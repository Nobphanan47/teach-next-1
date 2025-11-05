export const metadata = {
  title: 'ติดต่อเรา',
  description: 'แบบฟอร์มติดต่อหรือข้อมูลการติดต่อ',
};

export default function Contact() {
  return (
    <main className="min-h-screen py-24 px-4 bg-white dark:bg-gray-900">
      <div className="container mx-auto max-w-2xl">
        <h1 className="text-4xl font-bold mb-6 text-gray-900 dark:text-white">ติดต่อเรา</h1>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          สนใจสอบถามข้อมูลเพิ่มเติม กรุณากรอกแบบฟอร์มด้านล่างหรือส่งอีเมลมาที่ <a className="text-blue-600" href="mailto:info@example.com">info@example.com</a>
        </p>

        <form className="space-y-4 bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-200">ชื่อ</label>
            <input className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-gray-900 dark:text-white" placeholder="ชื่อของคุณ" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-200">อีเมล</label>
            <input className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-gray-900 dark:text-white" placeholder="you@example.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-200">ข้อความ</label>
            <textarea className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-gray-900 dark:text-white" rows={5} placeholder="ข้อความของคุณ" />
          </div>
          <div>
            <button type="button" className="inline-flex items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">ส่งข้อความ</button>
          </div>
        </form>
      </div>
    </main>
  );
}
