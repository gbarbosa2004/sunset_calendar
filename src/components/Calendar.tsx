import React, { useState, useEffect } from 'react';
import Month from './Month';
import TaskModal from './TaskModal';
import ThemeSwitcher from './ThemeSwitcher';
import StatsSidebar from './StatsSidebar';
import '../styles/Calendar.css';

interface Tasks {
    exercise: boolean;
    eatHealthy: boolean;
    productive: boolean;
    social: boolean;
    sleep: boolean;
}

const Calendar: React.FC = () => {
    // Main State: map dateString to tasks
    const [data, setData] = useState<Record<string, Tasks>>({});
    const [showReturnButton, setShowReturnButton] = useState(false);

    // Modal State
    const [selectedDate, setSelectedDate] = useState<string | null>(null);

    // Load from local storage on mount
    useEffect(() => {
        const saved = localStorage.getItem('habit-calendar-data');
        if (saved) {
            try {
                setData(JSON.parse(saved));
            } catch (e) {
                console.error("Failed to parse local storage", e);
            }
        }
    }, []);

    // Save to local storage on change
    useEffect(() => {
        if (Object.keys(data).length > 0) {
            localStorage.setItem('habit-calendar-data', JSON.stringify(data));
        }
    }, [data]);

    const handleDayClick = (dateString: string) => {
        setSelectedDate(dateString);
    };

    const closeModal = () => {
        setSelectedDate(null);
    };

    const toggleTask = (taskKey: keyof Tasks) => {
        if (!selectedDate) return;

        setData(prev => {
            const currentDayTasks = prev[selectedDate] || {
                exercise: false,
                eatHealthy: false,
                productive: false,
                social: false,
                sleep: false
            };

            const updatedDayTasks = {
                ...currentDayTasks,
                [taskKey]: !currentDayTasks[taskKey]
            };

            return {
                ...prev,
                [selectedDate]: updatedDayTasks
            };
        });
    };

    // Generate list of months to display
    const today = new Date();
    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth();

    // Fixed start date: February 2026
    const startYear = 2026;
    const startMonth = 1; // 0-indexed, so 1 is February

    const monthsToRender = [];

    // We want to render from Feb 2026 up to (Current Date + ~6 months) to keep it continuous
    // Calculate end date criteria
    const endDate = new Date(currentYear, currentMonth + 6, 1);

    let iterDate = new Date(startYear, startMonth, 1);

    // Sanity limit to prevent infinite loops if dates are weird
    let safetyCounter = 0;
    while (iterDate <= endDate && safetyCounter < 100) {
        monthsToRender.push({
            year: iterDate.getFullYear(),
            monthIndex: iterDate.getMonth()
        });

        // Increment month
        iterDate.setMonth(iterDate.getMonth() + 1);
        safetyCounter++;
    }

    // Scroll to today logic and Intersection Observer
    useEffect(() => {
        const todayId = `month-${currentYear}-${currentMonth}`;
        const el = document.getElementById(todayId);

        if (el) {
            // Initial scroll to view
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });

            // Setup observer to show button when "today" is out of view
            const observer = new IntersectionObserver(
                ([entry]) => {
                    // If not intersecting (out of view), show button
                    setShowReturnButton(!entry.isIntersecting);
                },
                {
                    threshold: 0.1, // Trigger when 10% or less is visible
                }
            );

            observer.observe(el);

            return () => {
                observer.disconnect();
            };
        }
    }, [currentYear, currentMonth]); // Dependencies shouldn't really change often

    const scrollToPresent = () => {
        const todayId = `month-${currentYear}-${currentMonth}`;
        const el = document.getElementById(todayId);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    };

    return (
        <div className="calendar-container">
            <div className="calendar-header">
                <h1>Did I earn the sunset?</h1>
            </div>

            <div className="main-content-wrapper">
                <div className="months-column">
                    {monthsToRender.map((m) => (
                        <div key={`${m.year}-${m.monthIndex}`} id={`month-${m.year}-${m.monthIndex}`} style={{ width: '100%' }}>
                            <Month
                                year={m.year}
                                monthIndex={m.monthIndex}
                                data={data}
                                onDayClick={handleDayClick}
                            />
                        </div>
                    ))}
                </div>
                <div className="stats-column">
                    <ThemeSwitcher />
                    <StatsSidebar data={data} startDate={new Date(2026, 1, 1)} />
                </div>
            </div>

            {showReturnButton && (
                <button
                    className="return-to-present-btn"
                    onClick={scrollToPresent}
                    aria-label="Return to present"
                >
                    Return to Present
                </button>
            )}

            {selectedDate && (
                <TaskModal
                    date={selectedDate}
                    tasks={data[selectedDate] || {
                        exercise: false,
                        eatHealthy: false,
                        productive: false,
                        social: false,
                        sleep: false
                    }}
                    onClose={closeModal}
                    onToggle={toggleTask}
                />
            )}
        </div>
    );
};

export default Calendar;
