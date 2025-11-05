export const metadata = {
  title: 'เกี่ยวกับเรา',
  description: 'ข้อมูลเกี่ยวกับเว็บไซต์และทีมงาน',
};

export default function About() {
  return (
    <main className="min-h-screen py-24 px-4 bg-white dark:bg-gray-900">
      <div className="container mx-auto max-w-3xl">
        <h1 className="text-4xl font-bold mb-6 text-gray-900 dark:text-white">เกี่ยวกับเรา</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">
          ยินดีต้อนรับสู่เว็บไซต์ของเรา เรามุ่งมั่นที่จะให้บริการโซลูชันที่ทันสมัยและใช้งานได้จริงสำหรับธุรกิจทุกขนาด
        </p>
        <p className="text-gray-600 dark:text-gray-300">
          ทีมของเราประกอบด้วยนักพัฒนามืออาชีพที่เชี่ยวชาญด้านเว็บ ดีไซน์ และประสบการณ์ผู้ใช้ เราทำงานร่วมกับลูกค้าเพื่อสร้างผลิตภัณฑ์ที่มีคุณค่า และตอบโจทย์ความต้องการเชิงธุรกิจ
        </p>
      </div>
    </main>
  );
}
