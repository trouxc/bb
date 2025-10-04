import React, { useState } from 'react';
import { 
    ArrowUturnLeftIcon, 
    QuestionMarkCircleIcon, 
    ChevronDownIcon,
    MegaphoneIcon, 
    BookOpenIcon, 
    CalendarDaysIcon, 
    WrenchScrewdriverIcon, 
    ClockIcon,
    UserCircleIcon,
    GraduationCapIcon
} from './icons';

interface HelpProps {
  onBack: () => void;
  isInitialSetup?: boolean;
}

const HELP_TOPICS = [
    {
        title: "لوحة التحكم",
        icon: <GraduationCapIcon className="w-6 h-6 text-cyan-500" />,
        content: "هي واجهتك الرئيسية. من هنا يمكنك الوصول السريع إلى جميع أقسام التطبيق مثل التبليغات، الملفات، الجدول، والأدوات. يمكنك أيضاً تغيير المظهر بين الفاتح والداكن، وتغيير اسمك."
    },
    {
        title: "التبليغات",
        icon: <MegaphoneIcon className="w-6 h-6 text-cyan-500" />,
        content: "هنا ستجد جميع الإعلانات المهمة من مسؤولي الدفعة. إذا كنت مسؤولاً، يمكنك إضافة، تعديل، أو حذف التبليغات."
    },
    {
        title: "الملفات الدراسية",
        icon: <BookOpenIcon className="w-6 h-6 text-cyan-500" />,
        content: "يحتوي هذا القسم على جميع المحاضرات والمواد الدراسية، مقسمة إلى مواد وزارية وغير وزارية لسهولة الوصول."
    },
    {
        title: "الجدول الدراسي",
        icon: <CalendarDaysIcon className="w-6 h-6 text-cyan-500" />,
        content: "أولاً، اختر مجموعتك الدراسية. بعدها، سيتم عرض جدولك الأسبوعي. يمكنك التبديل بين الأسبوع الفردي (A) والزوجي (B). إذا كنت مسؤولاً، يمكنك تعديل أي خانة في الجدول. يمكنك أيضاً تنزيل الجدول كملف PDF."
    },
    {
        title: "الأدوات المساعدة",
        icon: <WrenchScrewdriverIcon className="w-6 h-6 text-cyan-500" />,
        content: "مجموعة من الروابط الخارجية المفيدة التي تساعدك في دراستك، مثل تحويل الصور والمستندات إلى PDF وأدوات الذكاء الاصطناعي."
    },
    {
        title: "المهام والمؤقت",
        icon: <ClockIcon className="w-6 h-6 text-cyan-500" />,
        content: "نظم وقتك بفعالية. أضف مهامك اليومية في قائمة المهام، واستخدم مؤقت البومودورو (تقنية الطماطم) للتركيز أثناء الدراسة وأخذ فترات راحة منتظمة."
    },
    {
        title: "صلاحيات المدير",
        icon: <UserCircleIcon className="w-6 h-6 text-cyan-500" />,
        content: "إذا كان اسمك مسجلاً كمسؤول، ستحصل على صلاحيات إضافية مثل نشر وتعديل التبليغات، وتعديل الجدول الدراسي لجميع المجموعات."
    }
];

const AccordionItem: React.FC<{ title: string; icon: React.ReactNode; content: string; isOpen: boolean; onClick: () => void; }> = ({ title, icon, content, isOpen, onClick }) => {
    return (
        <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden transition-all duration-300">
            <button
                onClick={onClick}
                className="w-full flex justify-between items-center p-5 text-right bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                aria-expanded={isOpen}
            >
                <div className="flex items-center gap-4">
                    {icon}
                    <span className="font-bold text-lg text-slate-800 dark:text-white">{title}</span>
                </div>
                <ChevronDownIcon className={`w-6 h-6 text-slate-500 dark:text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            <div
                className={`grid transition-all duration-500 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
            >
                <div className="overflow-hidden">
                    <div className="p-5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{content}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

const Help: React.FC<HelpProps> = ({ onBack, isInitialSetup = false }) => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const handleToggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="p-4 md:p-8 animate-fade-in pb-24">
            <div className="flex items-center gap-4 mb-8">
                 <QuestionMarkCircleIcon className="w-10 h-10 text-cyan-500" />
                <h1 className="text-3xl font-bold text-slate-800 dark:text-white">التعليمات والمساعدة</h1>
            </div>

            <p className="text-lg text-slate-500 dark:text-slate-400 mb-8">
                أهلاً بك في قسم المساعدة! هنا يمكنك العثور على شروحات لجميع ميزات التطبيق. اضغط على أي قسم لعرض التفاصيل.
            </p>

            <div className="space-y-4">
                {HELP_TOPICS.map((topic, index) => (
                    <AccordionItem
                        key={index}
                        title={topic.title}
                        icon={topic.icon}
                        content={topic.content}
                        isOpen={openIndex === index}
                        onClick={() => handleToggle(index)}
                    />
                ))}
            </div>
            
            {isInitialSetup ? (
                <div className="mt-12 text-center animate-fade-in-up">
                    <button
                        onClick={onBack}
                        className="bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold py-3 px-12 rounded-xl shadow-lg shadow-cyan-500/20 transform hover:-translate-y-1 transition-all duration-300"
                    >
                        فهمت، لنبدأ!
                    </button>
                </div>
            ) : (
                <button
                    onClick={onBack}
                    aria-label="رجوع"
                    className="fixed bottom-6 left-6 z-20 bg-cyan-500 hover:bg-cyan-600 text-slate-950 w-16 h-16 rounded-full flex items-center justify-center shadow-lg shadow-cyan-500/30 hover:shadow-xl transform hover:scale-110 active:scale-100 transition-all duration-300"
                >
                    <ArrowUturnLeftIcon className="w-8 h-8" />
                </button>
            )}
        </div>
    );
};

export default Help;