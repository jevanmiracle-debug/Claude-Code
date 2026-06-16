import os
import base64
import io
from openai import AsyncOpenAI, OpenAI
from PIL import Image
import logging

logger = logging.getLogger(__name__)

class SiteAnalysisImageGenerator:
    """
    Generates site analysis diagrams using OpenAI DALL-E API.
    Creates visual representations of wind patterns, sun paths, boundaries, etc.
    """

    def __init__(self, api_key: str = None):
        self.api_key = api_key or os.getenv("OPENAI_API_KEY")
        if not self.api_key:
            raise ValueError("OPENAI_API_KEY environment variable not set")
        self.client = OpenAI(api_key=self.api_key)

    async def generate_site_analysis_image(self, location_name: str, analysis_data: dict) -> dict:
        """
        Generates a comprehensive site analysis visualization using DALL-E.
        Combines all analysis aspects into a single informative diagram.
        """
        try:
            prompt = self._build_prompt(location_name, analysis_data)
            logger.info(f"Generating image with prompt: {prompt[:100]}...")

            response = self.client.images.generate(
                model="dall-e-3",
                prompt=prompt,
                size="1024x1024",
                quality="hd",
                n=1
            )

            image_url = response.data[0].url
            image_data = self._fetch_and_encode_image(image_url)

            return {
                "success": True,
                "image_url": image_url,
                "image_base64": image_data,
                "prompt_used": prompt,
                "model": "dall-e-3"
            }

        except Exception as e:
            logger.error(f"Image generation failed: {str(e)}")
            return {
                "success": False,
                "error": str(e)
            }

    def _build_prompt(self, location_name: str, analysis_data: dict) -> str:
        """
        Constructs a detailed prompt for DALL-E based on the analysis data.
        Creates a comprehensive landscape analysis visualization.
        """
        wind = analysis_data.get("wind_zones", {})
        sun = analysis_data.get("sun_path", {})
        boundaries = analysis_data.get("boundaries", {})
        house = analysis_data.get("house_mass", {})
        views = analysis_data.get("views", {})

        prompt = f"""
        Create a professional landscape site analysis diagram for {location_name}.
        The diagram should show a bird's-eye view of the property with:

        1. LAND LAYOUT:
           - Property boundaries marked in solid lines
           - Area: {boundaries.get('area_estimate', 'approx 1 hectare')}
           - Perimeter: {boundaries.get('perimeter_estimate', 'approx 450m')}
           - Shape: {boundaries.get('shape', 'irregular')}
           - Slope/elevation changes indicated with contour lines

        2. WIND PATTERNS:
           - Green arrows showing good wind zones ({wind.get('good_wind', {}).get('direction', 'variable')})
           - Red arrows showing bad wind exposure ({wind.get('bad_wind', {}).get('direction', 'variable')})
           - Wind intensity indicated by arrow size
           - Coverage percentages labeled

        3. SUN PATH:
           - Yellow arc showing summer sun path
           - Orange arc showing winter sun path
           - Time markers (sunrise/sunset times)
           - Shaded areas marked in gray for north-facing zones
           - Peak sun hours highlighted

        4. HOUSE PLACEMENT:
           - Recommended house location shown as blue rectangle
           - Optimal orientation angle marked
           - Setback distances from boundaries labeled
           - 20m, 15m, 10m buffer zones shown

        5. VIEWS & FOCAL POINTS:
           - Primary view direction marked with blue binoculars icon pointing {views.get('house_views', {}).get('primary', {}).get('direction', 'south')}
           - Garden focal points marked with green circles
           - Sightlines drawn with dashed lines

        6. NEIGHBORS & BOUNDARIES:
           - Neighboring properties shown in light purple
           - Privacy screening areas highlighted in green
           - Boundary features (walls, fences, tree lines) marked

        7. LEGEND:
           - Color coding and symbols clearly labeled
           - North arrow in top right
           - Scale reference

        Style: Professional landscape architecture diagram, clean, clear, and informative.
        Use colors: green (good), red (bad/exposed), blue (house/water), yellow/orange (sun),
        gray (shade), purple (neighbors), white background.
        High clarity, suitable for client presentations.
        """

        return prompt.strip()

    def _fetch_and_encode_image(self, image_url: str) -> str:
        """
        Fetches image from URL and encodes it as base64 for storage.
        """
        try:
            import requests
            response = requests.get(image_url, timeout=30)
            response.raise_for_status()

            image_data = base64.b64encode(response.content).decode('utf-8')
            return image_data
        except Exception as e:
            logger.error(f"Failed to fetch/encode image: {str(e)}")
            return None

    async def generate_wind_analysis_image(self, location_name: str, wind_data: dict) -> dict:
        """
        Generates a specialized wind pattern analysis diagram.
        """
        try:
            prompt = f"""
            Create a detailed wind pattern analysis diagram for {location_name}.
            Show a top-down view of the property with:

            - Wind direction arrows indicating flow patterns
            - Good wind zones (beneficial prevailing winds) in GREEN
            - Bad wind zones (harsh/cold winds) in RED
            - Wind speed indicated by arrow thickness
            - Seasonal variations shown in separate quadrants:
              * Spring (top-left): {wind_data.get('good_wind', {}).get('direction', 'variable')} winds
              * Summer (top-right): Lighter winds with good cooling
              * Fall (bottom-left): Moderate winds
              * Winter (bottom-right): {wind_data.get('bad_wind', {}).get('direction', 'strong winds')}

            - Existing windbreak features marked (trees, fences)
            - Recommended windbreak locations highlighted
            - Property boundaries in black
            - Scale and legend included

            Professional landscape architecture style, clear and precise.
            """

            response = self.client.images.generate(
                model="dall-e-3",
                prompt=prompt,
                size="1024x1024",
                quality="hd",
                n=1
            )

            image_url = response.data[0].url
            image_data = self._fetch_and_encode_image(image_url)

            return {
                "success": True,
                "image_url": image_url,
                "image_base64": image_data,
                "analysis_type": "wind"
            }
        except Exception as e:
            logger.error(f"Wind image generation failed: {str(e)}")
            return {"success": False, "error": str(e)}

    async def generate_sun_path_image(self, location_name: str, sun_data: dict) -> dict:
        """
        Generates a specialized sun path analysis diagram.
        """
        try:
            prompt = f"""
            Create a professional sun path analysis diagram for {location_name}.
            Show a property diagram with:

            - Summer sun path arc in bright yellow (sunrise: {sun_data.get('summer', {}).get('sunrise_time', '5:30 AM')}, sunset: {sun_data.get('summer', {}).get('sunset_time', '8:30 PM')})
            - Winter sun path arc in orange (sunrise: {sun_data.get('winter', {}).get('sunrise_time', '7:30 AM')}, sunset: {sun_data.get('winter', {}).get('sunset_time', '5:00 PM')})
            - Equinox sun path arc in gold (sunrise: {sun_data.get('spring_fall', {}).get('sunrise_time', '6:30 AM')}, sunset: {sun_data.get('spring_fall', {}).get('sunset_time', '6:30 PM')})
            - Time markers every 2 hours along each arc
            - Shaded areas marked in light gray (north-facing zones, always shaded)
            - Peak UV hours (10 AM - 3 PM) highlighted in red circle
            - Plant icons showing:
              * Sun-loving plants (south-facing): sunflower symbols
              * Shade plants (north-facing): tree symbols
              * Mixed light plants (east-facing): half-sun symbols

            - Building footprint shown for reference
            - Property boundaries in dark lines
            - Cardinal directions (N, S, E, W) labeled
            - Legend explaining symbols

            Architectural rendering style, accurate and educational.
            """

            response = self.client.images.generate(
                model="dall-e-3",
                prompt=prompt,
                size="1024x1024",
                quality="hd",
                n=1
            )

            image_url = response.data[0].url
            image_data = self._fetch_and_encode_image(image_url)

            return {
                "success": True,
                "image_url": image_url,
                "image_base64": image_data,
                "analysis_type": "sun_path"
            }
        except Exception as e:
            logger.error(f"Sun path image generation failed: {str(e)}")
            return {"success": False, "error": str(e)}
