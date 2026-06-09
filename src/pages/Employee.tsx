import { useState } from 'react'
import type { FormEvent } from 'react'
import PageHeader from '../components/PageHeader'
import AnimatedSection from '../components/AnimatedSection'
import Card from '../components/Card'
import Input from '../components/Input'
import Button from '../components/Button'
import StatCard from '../components/StatCard'

export default function Employee() {
  const [name, setName] = useState('سارة العنزي')
  const [phone, setPhone] = useState('+965 9000 1234')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
  }

  return (
    <div className="flex flex-col gap-stack-lg">
      <PageHeader
        title="ملف الموظف والإعدادات الشخصية"
        subtitle="Employee Profile — personal details and preferences"
      />

      <AnimatedSection>
        <div className="grid grid-cols-1 gap-gutter lg:grid-cols-3">
          <Card className="flex flex-col items-center gap-3 p-6 lg:col-span-1">
            <span
              className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-nav-bg text-headline-md text-text-inverse"
              aria-hidden="true"
            >
              س
            </span>
            <div className="text-center">
              <h2 className="text-headline-sm">سارة العنزي</h2>
              <p className="text-label-md text-text-secondary">مدير مشاريع</p>
            </div>
          </Card>

          <div className="grid grid-cols-1 gap-gutter sm:grid-cols-2 lg:col-span-2">
            <StatCard label="المشاريع المُدارة" value="9" />
            <StatCard label="زيارات هذا الشهر" value="14" />
            <StatCard label="سنوات الخبرة" value="6" />
            <StatCard label="نسبة الإنجاز" value="92%" />
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection>
        <Card className="p-6">
          <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
            <h2 className="text-headline-sm">البيانات الشخصية</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input
                label="الاسم الكامل"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <Input
                label="رقم الهاتف"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <Input label="البريد الإلكتروني" type="email" defaultValue="sara@gardendesign.com" />
              <Input label="القسم" defaultValue="إدارة المشاريع" />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="ghost">إلغاء</Button>
              <Button type="submit" variant="primary">
                حفظ
              </Button>
            </div>
          </form>
        </Card>
      </AnimatedSection>
    </div>
  )
}
