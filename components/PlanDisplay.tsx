
import React from 'react';
import jsPDF from 'jspdf';
import { MealPlan, Meal, DailyPlan } from '../types';
import { ArrowLeftIcon, ClipboardListIcon, ShoppingCartIcon, DownloadIcon } from './icons';

interface PlanDisplayProps {
    plan: MealPlan;
    onReset: () => void;
}

const DetailedMealCard: React.FC<{ meal: Meal, mealType: string }> = ({ meal, mealType }) => (
    <div className="bg-white p-6 rounded-xl border border-gray-200 h-full flex flex-col">
        <h4 className="font-bold text-gray-500 text-sm uppercase tracking-wider mb-2">{mealType}</h4>
        <p className="font-serif text-xl font-bold text-gray-800 mb-2">{meal.title}</p>
        <p className="text-sm text-gray-600 mb-4 flex-grow">{meal.description}</p>
        
        <div className="space-y-4">
            <div>
                <h5 className="font-semibold text-gray-700 mb-2">Ingredients</h5>
                <ul className="space-y-1 text-sm text-gray-600 list-disc list-inside">
                    {meal.ingredients.map((item, index) => <li key={index}>{item}</li>)}
                </ul>
            </div>
            <div>
                <h5 className="font-semibold text-gray-700 mb-2 mt-4">Instructions</h5>
                <ol className="space-y-2 text-sm text-gray-600">
                    {meal.instructions.map((step, index) => 
                        <li key={index} className="flex items-start">
                            <span className="mr-2 flex-shrink-0 text-green-600 font-semibold">{index + 1}.</span>
                            <span>{step}</span>
                        </li>
                    )}
                </ol>
            </div>
        </div>
    </div>
);


const PlanDisplay: React.FC<PlanDisplayProps> = ({ plan, onReset }) => {
    
    const handleDownloadPdf = () => {
        const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
        const margin = 10;
        const pageWidth = doc.internal.pageSize.getWidth();
        const pageHeight = doc.internal.pageSize.getHeight();

        // --- Page 1: Horizontal Calendar ---
        doc.setFontSize(20);
        doc.setFont('helvetica', 'bold');
        doc.text('Weekly Meal Plan Calendar', pageWidth / 2, margin + 5, { align: 'center' });

        const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
        const orderedDailyPlans = days.map(dayName => plan.dailyPlans.find(p => p.day === dayName)).filter((p): p is DailyPlan => !!p);

        const tableStartX = margin;
        const tableStartY = margin + 15;
        const tableWidth = pageWidth - margin * 2;
        const tableHeaderHeight = 10;
        const mealTypes = ['Breakfast', 'Lunch', 'Dinner'];
        const tableRowHeight = (pageHeight - tableStartY - tableHeaderHeight - margin) / mealTypes.length;
        const colWidth = tableWidth / days.length;

        doc.setFontSize(11);
        doc.setFont('helvetica', 'bold');
        days.forEach((day, i) => {
            doc.rect(tableStartX + i * colWidth, tableStartY, colWidth, tableHeaderHeight, 'S');
            doc.text(day, tableStartX + i * colWidth + colWidth / 2, tableStartY + 7, { align: 'center' });
        });

        doc.setFontSize(9);
        doc.setFont('helvetica', 'normal');
        mealTypes.forEach((mealType, rowIndex) => {
            orderedDailyPlans.forEach((dayPlan, colIndex) => {
                const cellX = tableStartX + colIndex * colWidth;
                const cellY = tableStartY + tableHeaderHeight + rowIndex * tableRowHeight;
                doc.rect(cellX, cellY, colWidth, tableRowHeight, 'S');

                const meal = dayPlan[mealType.toLowerCase() as keyof Omit<typeof dayPlan, 'day'>];
                if (meal && meal.title) {
                    const splitText = doc.splitTextToSize(meal.title, colWidth - 4);
                    doc.text(splitText, cellX + 2, cellY + 5);
                }
            });
        });

        // --- Subsequent Pages: Daily Details (Portrait) ---
        orderedDailyPlans.forEach(day => {
            doc.addPage('a4', 'portrait');
            let y = margin;
            const pageW = doc.internal.pageSize.getWidth();

            const checkPageBreak = (spaceNeeded: number) => {
                if (y + spaceNeeded > doc.internal.pageSize.getHeight() - margin) {
                    doc.addPage('a4', 'portrait');
                    y = margin;
                }
            };
            const addPageTitle = (title: string) => {
                checkPageBreak(12);
                doc.setFontSize(18);
                doc.setFont('helvetica', 'bold');
                doc.text(title, margin, y);
                y += 12;
            };
            const addMeal = (type: string, meal: Meal) => {
                const mealTitleText = doc.splitTextToSize(`${type}: ${meal.title}`, pageW - margin * 2);
                const spaceForMeal = 20 + meal.ingredients.length * 4 + meal.instructions.length * 4 + mealTitleText.length * 7;
                checkPageBreak(spaceForMeal);
                doc.setFontSize(14);
                doc.setFont('helvetica', 'bold');
                doc.text(mealTitleText, margin, y);
                y += mealTitleText.length * 7;

                doc.setFontSize(10);
                doc.setFont('helvetica', 'bold');
                doc.text('Ingredients:', margin, y);
                y += 5;
                doc.setFont('helvetica', 'normal');
                meal.ingredients.forEach(i => {
                    const text = doc.splitTextToSize(`\u2022 ${i}`, pageW - margin * 2 - 5);
                    checkPageBreak(text.length * 4);
                    doc.text(text, margin + 2, y);
                    y += text.length * 4;
                });
                y += 3;

                doc.setFont('helvetica', 'bold');
                doc.text('Instructions:', margin, y);
                y += 5;
                doc.setFont('helvetica', 'normal');
                meal.instructions.forEach((step, i) => {
                    const text = doc.splitTextToSize(`${i + 1}. ${step}`, pageW - margin * 2 - 5);
                    checkPageBreak(text.length * 4);
                    doc.text(text, margin + 2, y);
                    y += text.length * 4;
                });
                y += 10;
            };

            addPageTitle(day.day);
            addMeal('Breakfast', day.breakfast);
            addMeal('Lunch', day.lunch);
            addMeal('Dinner', day.dinner);
        });
    
        // --- Last Page: Shopping List (Portrait) ---
        doc.addPage('a4', 'portrait');
        let yShop = margin;
        const shopPageW = doc.internal.pageSize.getWidth();

        doc.setFontSize(18);
        doc.setFont('helvetica', 'bold');
        doc.text('Weekly Shopping List', margin, yShop);
        yShop += 12;

        const listPageHeight = doc.internal.pageSize.getHeight();
        const shoppingList = plan.shoppingList;
        const numColumns = 3;
        const colWidthShop = (shopPageW - margin * 2 - (numColumns - 1) * 5) / numColumns;
        const itemsPerColumn = Math.ceil(shoppingList.length / numColumns);

        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');

        for (let i = 0; i < numColumns; i++) {
            const start = i * itemsPerColumn;
            const end = start + itemsPerColumn;
            const columnItems = shoppingList.slice(start, end);
            const x = margin + i * (colWidthShop + 5);
            let y = yShop;

            columnItems.forEach(item => {
                const text = `\u2022 ${item}`;
                const splitText = doc.splitTextToSize(text, colWidthShop);
                const textHeight = splitText.length * 5;
                if (y + textHeight > listPageHeight - margin) {
                    // This simple model assumes columns won't break pages.
                }
                doc.text(splitText, x, y);
                y += textHeight;
            });
        }
    
        doc.save(`${plan.title.replace(/\s+/g, '-').toLowerCase()}-meal-plan.pdf`);
    };

    return (
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-700 animate-fade-in w-full">
            <div className="p-8">
                {/* Header Section */}
                <div className="mb-12">
                    <div className="flex justify-between items-start flex-wrap gap-4">
                        <button onClick={onReset} className="flex items-center gap-2 text-sm font-semibold text-green-600 hover:text-green-700 dark:hover:text-green-500 transition-colors">
                            <ArrowLeftIcon className="w-4 h-4" />
                            Create Another Plan
                        </button>
                         <button 
                            onClick={handleDownloadPdf} 
                            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white text-sm font-semibold rounded-lg hover:bg-green-700 transition-colors shadow-sm"
                        >
                            <DownloadIcon className="w-4 h-4" />
                            Save Plan as PDF
                        </button>
                    </div>

                    <div className="mt-6 flex items-center gap-4">
                         <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                            <ClipboardListIcon className="w-7 h-7 text-green-600" />
                        </div>
                        <div>
                            <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight font-serif">{plan.title}</h2>
                            <p className="mt-1 text-lg text-gray-600 dark:text-gray-400">{plan.duration} Meal Plan</p>
                        </div>
                    </div>
                </div>

                {/* Content Section */}
                <div className="space-y-12">
                    {plan.dailyPlans.map((daily) => (
                        <div key={daily.day}>
                            <h3 className="text-2xl font-bold font-serif text-gray-800 mb-6">{daily.day}</h3>
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                               <DetailedMealCard meal={daily.breakfast} mealType="Breakfast" />
                               <DetailedMealCard meal={daily.lunch} mealType="Lunch" />
                               <DetailedMealCard meal={daily.dinner} mealType="Dinner" />
                            </div>
                        </div>
                    ))}
                    
                    <div>
                        <h3 className="text-2xl font-bold font-serif text-gray-800 mb-6 flex items-center gap-3">
                           <ShoppingCartIcon className="w-6 h-6 text-gray-700" />
                           Weekly Shopping List
                        </h3>
                        <div className="bg-white p-6 rounded-xl border border-gray-200">
                            <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-2">
                               {plan.shoppingList.map((item, index) => (
                                   <li key={index}>
                                       <label className="flex items-center text-sm text-gray-700 hover:bg-gray-50 p-1 rounded">
                                           <input type="checkbox" className="h-4 w-4 rounded border-gray-300 text-green-600 focus:ring-green-500" />
                                           <span className="ml-2">{item}</span>
                                       </label>
                                   </li>
                               ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PlanDisplay;
