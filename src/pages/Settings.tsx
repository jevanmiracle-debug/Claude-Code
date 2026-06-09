import { useState } from 'react'
import type { FormEvent } from 'react'
import PageHeader from '../components/PageHeader'
import AnimatedSection from '../components/AnimatedSection'
import Card from '../components/Card'
import Input from '../components/Input'
import Button from '../components/Button'

export default function Settings() {
  const [companyName, setCompanyName] = useState('Garden Design')
  const [iban, setIban] = useState('KW81CBKU0000000000001234560101')
  const [bank, setBank] = useState('بنك الكويت الوطني')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
  }

  return (
    <div className="flex flex-col gap-stack-lg">
      <PageHeader
        title="إعدادات الشركة"
        subtitle="Settings — company profile and bank details"
      />

      <AnimatedSection>
        <Card className="p-6">
          <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
            <h2 className="text-headline-sm">البيانات العامة</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input
                label="اسم الشركة"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
              />
              <Input label="رقم الرخصة التجارية" defaultValue="123456/2020" />
            </div>

            <h2 className="text-headline-sm">البيانات البنكية</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input
                label="اسم البنك"
                value={bank}
                onChange={(e) => setBank(e.target.value)}
              />
              <Input
                label="رقم الآيبان (IBAN)"
                value={iban}
                onChange={(e) => setIban(e.target.value)}
                hint="يُستخدم في الفواتير والتحويلات"
              />
            </div>

            <div className="flex justify-end gap-2">
              <Button variant="ghost">إلغاء</Button>
              <Button type="submit" variant="primary">
                حفظ التغييرات
              </Button>
            </div>
          </form>
        </Card>
      </AnimatedSection>
    </div>
  )
}
