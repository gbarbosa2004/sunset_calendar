
import React, { useMemo } from 'react';
import '../styles/StatsSidebar.css';

interface Tasks {
    exercise: boolean;
    eatHealthy: boolean;
    productive: boolean;
    social: boolean;
    sleep: boolean;
}

interface StatsSidebarProps {
    data: Record<string, Tasks>;
    startDate: Date;
}

const StatsSidebar: React.FC<StatsSidebarProps> = ({ data, startDate }) => {
    const stats = useMemo(() => {
        const today = new Date();
        // Reset time part to compare only dates
        today.setHours(0, 0, 0, 0);

        const start = new Date(startDate);
        start.setHours(0, 0, 0, 0);

        let totalDays = 0;
        const distribution = [0, 0, 0, 0, 0, 0]; // 0 to 5 tasks
        const habitCounts = {
            exercise: 0,
            eatHealthy: 0,
            productive: 0,
            social: 0,
            sleep: 0
        };

        // Iterate from start date to today
        const iter = new Date(start);
        while (iter <= today) {
            totalDays++;
            const dateString = `${iter.getFullYear()}-${String(iter.getMonth() + 1).padStart(2, '0')}-${String(iter.getDate()).padStart(2, '0')}`;
            const dayTasks = data[dateString];

            if (!dayTasks) {
                // No data for this day implies 0 tasks done
                distribution[0]++;
            } else {
                let completedCount = 0;
                if (dayTasks.exercise) { completedCount++; habitCounts.exercise++; }
                if (dayTasks.eatHealthy) { completedCount++; habitCounts.eatHealthy++; }
                if (dayTasks.productive) { completedCount++; habitCounts.productive++; }
                if (dayTasks.social) { completedCount++; habitCounts.social++; }
                if (dayTasks.sleep) { completedCount++; habitCounts.sleep++; }

                distribution[completedCount]++;
            }

            iter.setDate(iter.getDate() + 1);
        }

        return { totalDays, distribution, habitCounts };
    }, [data, startDate]);

    const getPercentage = (count: number) => {
        if (stats.totalDays === 0) return 0;
        return Math.round((count / stats.totalDays) * 100);
    };

    return (
        <div className="stats-sidebar">
            <h2 className="stats-title">Performance</h2>

            <div className="stats-section">
                <h3 className="stats-subtitle">Habit Adherence</h3>
                <div className="stat-row">
                    <span>Exercise</span>
                    <span className="stat-value">{getPercentage(stats.habitCounts.exercise)}%</span>
                </div>
                <div className="stat-row">
                    <span>Eat Healthy</span>
                    <span className="stat-value">{getPercentage(stats.habitCounts.eatHealthy)}%</span>
                </div>
                <div className="stat-row">
                    <span>Productive</span>
                    <span className="stat-value">{getPercentage(stats.habitCounts.productive)}%</span>
                </div>
                <div className="stat-row">
                    <span>Social</span>
                    <span className="stat-value">{getPercentage(stats.habitCounts.social)}%</span>
                </div>
                <div className="stat-row">
                    <span>8h Sleep</span>
                    <span className="stat-value">{getPercentage(stats.habitCounts.sleep)}%</span>
                </div>
            </div>

            <div className="stats-section">
                <h3 className="stats-subtitle">Daily Completion</h3>
                {[5, 4, 3, 2, 1, 0].map(count => (
                    <div className="stat-row" key={count}>
                        <div className="stat-label-with-dot">
                            <span className={`dot check-${count}`}></span>
                            <span>{count} Tasks</span>
                        </div>
                        <span className="stat-value">{getPercentage(stats.distribution[count])}%</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default StatsSidebar;
