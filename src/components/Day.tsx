import React from 'react';

interface DayProps {
    dayOfMonth: number;
    dateString: string;
    data: {
        exercise: boolean;
        eatHealthy: boolean;
        productive: boolean;
        social: boolean;
    } | undefined;
    onClick: () => void;
}

const Day: React.FC<DayProps> = ({ dayOfMonth, data, onClick }) => {
    const getCheckCount = () => {
        if (!data) return 0;
        return Object.values(data).filter(Boolean).length;
    };

    const count = getCheckCount();
    // If data exists, we use the specific color class, otherwise default empty/0
    // Note: user asked: "If i did nothing it should be red." => check-0
    // But if the day is in the future or not initialized, what triggers 'red'?
    // We assume if a record exists in DB (even if empty) it's red.
    // If no record exists, we treat it as uninitialized/default dark for now?
    // Actually, let's treat "no record" as "0 checks" if it is in the past, but for simplicity let's just default to check-0 if the user has ever interacted or if we blindly map it.
    // Wait, better UX: if Date < Today and no data, maybe it should be red? 
    // For now, let's just stick to: if data object exists => color it. If undefined => default dark.
    // BUT, to follow "If i did nothing it should be red", we might want to ensure we treat "undefined" as 0 checks if the user opened it.
    // Let's pass the status.

    const hasEntry = !!data;
    const colorClass = hasEntry ? `check-${count}` : '';

    return (
        <div
            className={`day-cell ${colorClass}`}
            onClick={onClick}
        >
            {dayOfMonth}
        </div>
    );
};

export default Day;
