import React from 'react';
import { Users, Monitor, TrendingUp, TrendingDown } from 'lucide-react';
import avatar1 from "../avatars/1.png";
import avatar2 from "../avatars/2.png";
import avatar3 from "../avatars/3.png";
import avatar4 from "../avatars/4.png";


function StatsCards() {
    return (
        <div className="stats-section">
            {/* Carte 1 : Total Customers */}
            <div className="stat-card">
                <div className="stat-content">
                    <div className="stat-info">
                        <p className="stat-label">Total Customers</p>
                        <p className="stat-value">5,423</p>
                        <div className="stat-trend">
                            <TrendingUp className="trend-icon-up" />
                            <span className="trend-value-up">16%</span>
                            <span className="trend-text">this month</span>
                        </div>
                    </div>
                    <div className="stat-icon-container green">
                        <Users className="stat-icon" />
                    </div>
                </div>
            </div>

            {/* Carte 2 : Members */}
            <div className="stat-card">
                <div className="stat-content">
                    <div className="stat-info">
                        <p className="stat-label">Members</p>
                        <p className="stat-value">1,893</p>
                        <div className="stat-trend">
                            <TrendingDown className="trend-icon-down" />
                            <span className="trend-value-down">1%</span>
                            <span className="trend-text">this month</span>
                        </div>
                    </div>
                    <div className="stat-icon-container green">
                        <Users className="stat-icon" />
                    </div>
                </div>
            </div>

            {/* Carte 3 : Active Now */}
            <div className="stat-card">
                <div className="stat-content">
                    <div className="stat-info">
                        <p className="stat-label">Active Now</p>
                        <p className="stat-value">189</p>
                        <div className="avatar-group">
                            <img src={avatar1} alt="User 1" className="avatar" />
                            <img src={avatar2} alt="User 2" className="avatar" />
                            <img src={avatar3} alt="User 3" className="avatar" />
                            <img src={avatar4} alt="User 4" className="avatar" />
                        </div>                    </div>
                    <div className="stat-icon-container red">
                        <Monitor className="stat-icon" />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default StatsCards;