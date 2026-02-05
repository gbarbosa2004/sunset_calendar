import React from 'react';
import Day from './Day';

interface MonthProps {
    year: number;
    monthIndex: number; // 0-11
    data: Record<string, any>; // full data object
    onDayClick: (dateString: string) => void;
}

const Month: React.FC<MonthProps> = ({ year, monthIndex, data, onDayClick }) => {
    const monthDate = new Date(year, monthIndex, 1);
    const monthName = monthDate.toLocaleString('default', { month: 'long', year: 'numeric' });

    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
    const firstDayOfWeek = new Date(year, monthIndex, 1).getDay(); // 0 = Sunday

    // Adjust for Monday start if preferred? The image has Mon start. 
    // JS getDay(): 0=Sun, 1=Mon...
    // If we want Mon=0, Sun=6: (day + 6) % 7
    const startDay = (firstDayOfWeek + 6) % 7;

    const days = [];

    // Padding for empty start days
    for (let i = 0; i < startDay; i++) {
        days.push(<div key={`empty-${i}`} className="day-cell empty" />);
    }

    // Actual days
    for (let d = 1; d <= daysInMonth; d++) {
        // Format YYYY-MM-DD
        // Be careful with timezone/locale issues. Manually constructing string is safest for keys.
        const dateString = `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        const dayData = data[dateString];

        days.push(
            <Day
                key={dateString}
                dayOfMonth={d}
                dateString={dateString}
                data={dayData}
                onClick={() => onDayClick(dateString)}
            />
        );
    }

    return (
        <div className="month-container">
            <div className="month-title">{monthName}</div>
            <div className="days-grid">
                <div className="weekday-header">Mon</div>
                <div className="weekday-header">Tue</div>
                <div className="weekday-header">Wed</div>
                <div className="weekday-header">Thu</div>
                <div className="weekday-header">Fri</div>
                <div className="weekday-header">Sat</div>
                <div className="weekday-header">Sun</div>
                {days}
            </div>
        </div>
    );
};

export default Month;
