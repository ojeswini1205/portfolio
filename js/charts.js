/**
 * charts.js - Native SVG Dashboard Visualizations
 * Dynamic vector-based gauges and radar skill matrix charts.
 */

document.addEventListener('DOMContentLoaded', () => {
    initRadarChart();
    initDashboardGauges();
});

/* ==========================================================================
   1. RADAR SKILL MATRIX CHART (PURE SVG)
   ========================================================================== */
function initRadarChart() {
    const container = document.getElementById('radar-container');
    if (!container) return;
    
    // Skill Axes & Levels
    const skills = [
        { label: 'Data Analytics', value: 90 },
        { label: 'ML / DL', value: 85 },
        { label: 'NLP', value: 80 },
        { label: 'Frontend', value: 80 },
        { label: 'Backend', value: 85 },
        { label: 'Databases', value: 82 }
    ];
    
    const size = 180;
    const center = size / 2;
    const radius = 60;
    const totalAxes = skills.length;
    
    // Create SVG Element
    let svg = `<svg width="100%" height="100%" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">`;
    
    // Define Gradients
    svg += `
        <defs>
            <linearGradient id="radar-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#8b5cf6" stop-opacity="0.65" />
                <stop offset="100%" stop-color="#06b6d4" stop-opacity="0.65" />
            </linearGradient>
            <linearGradient id="radar-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#8b5cf6" />
                <stop offset="100%" stop-color="#06b6d4" />
            </linearGradient>
        </defs>
    `;
    
    // Draw Concentric Background Polygons (Web rings at 25%, 50%, 75%, 100%)
    const rings = [0.25, 0.5, 0.75, 1];
    rings.forEach(ring => {
        let ringPoints = [];
        for (let i = 0; i < totalAxes; i++) {
            const angle = (i * 2 * Math.PI) / totalAxes - Math.PI / 2;
            const x = center + radius * ring * Math.cos(angle);
            const y = center + radius * ring * Math.sin(angle);
            ringPoints.push(`${x},${y}`);
        }
        svg += `<polygon points="${ringPoints.join(' ')}" fill="none" stroke="var(--border-color)" stroke-width="0.8" />`;
    });
    
    // Draw Axis lines from center to outer points
    for (let i = 0; i < totalAxes; i++) {
        const angle = (i * 2 * Math.PI) / totalAxes - Math.PI / 2;
        const x = center + radius * Math.cos(angle);
        const y = center + radius * Math.sin(angle);
        svg += `<line x1="${center}" y1="${center}" x2="${x}" y2="${y}" stroke="var(--border-color)" stroke-width="0.8" />`;
    }
    
    // Calculate Data Polygon Points
    let dataPoints = [];
    skills.forEach((skill, i) => {
        const angle = (i * 2 * Math.PI) / totalAxes - Math.PI / 2;
        const r = (skill.value / 100) * radius;
        const x = center + r * Math.cos(angle);
        const y = center + r * Math.sin(angle);
        dataPoints.push(`${x},${y}`);
    });
    
    // Draw Data Polygon
    svg += `
        <polygon points="${dataPoints.join(' ')}" 
                 fill="url(#radar-grad)" 
                 stroke="url(#radar-stroke)" 
                 stroke-width="1.5" 
                 class="radar-polygon-anim">
        </polygon>
    `;
    
    // Draw Data Dots
    skills.forEach((skill, i) => {
        const angle = (i * 2 * Math.PI) / totalAxes - Math.PI / 2;
        const r = (skill.value / 100) * radius;
        const x = center + r * Math.cos(angle);
        const y = center + r * Math.sin(angle);
        svg += `<circle cx="${x}" cy="${y}" r="2.5" fill="#ffffff" stroke="var(--color-cyan)" stroke-width="1.2" />`;
    });
    
    // Draw Labels around outer ring
    skills.forEach((skill, i) => {
        const angle = (i * 2 * Math.PI) / totalAxes - Math.PI / 2;
        // Move labels slightly further out
        const labelRadius = radius + 14;
        const x = center + labelRadius * Math.cos(angle);
        const y = center + labelRadius * Math.sin(angle);
        
        // Text alignment adjustments based on location
        let anchor = 'middle';
        let dy = '0.35em';
        if (Math.cos(angle) > 0.1) {
            anchor = 'start';
        } else if (Math.cos(angle) < -0.1) {
            anchor = 'end';
        }
        
        if (Math.sin(angle) < -0.8) {
            dy = '-0.2em';
        } else if (Math.sin(angle) > 0.8) {
            dy = '0.8em';
        }
        
        svg += `
            <text x="${x}" y="${y}" 
                  font-family="var(--font-sans)" 
                  font-size="8px" 
                  font-weight="600"
                  fill="var(--text-secondary)" 
                  text-anchor="${anchor}" 
                  dy="${dy}">
                ${skill.label}
            </text>
        `;
    });
    
    svg += '</svg>';
    container.innerHTML = svg;
}

/* ==========================================================================
   2. REUSABLE CIRCULAR RADIAL GAUGES (PURE SVG)
   ========================================================================== */
function initDashboardGauges() {
    // 1. EduPredict Accuracy Gauge (XGBoost)
    createCircularGauge('ml-accuracy-gauge', 95.4, 'var(--color-emerald)', 8, false);
    
    // 2. Data Analytics resource level (90%)
    createCircularGauge('gauge-data-analytics', 90, 'var(--color-cyan)', 6, true);
    
    // 3. AI/ML resource level (85%)
    createCircularGauge('gauge-ai-ml', 85, 'var(--color-purple)', 6, true);
    
    // 4. Fullstack level (80%)
    createCircularGauge('gauge-fullstack', 80, 'var(--color-amber)', 6, true);
}

/**
 * Renders an animated SVG gauge inside a target container
 * @param {string} containerId - Element ID to receive the SVG
 * @param {number} percentage - Core gauge percentage value (0 to 100)
 * @param {string} color - Vector stroke color (hex or var)
 * @param {number} strokeWidth - Stroke size for gauge tracks
 * @param {boolean} hideText - If true, do not render inner text inside the circle
 */
function createCircularGauge(containerId, percentage, color, strokeWidth = 8, hideText = false) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    const size = 60;
    const center = size / 2;
    const radius = center - (strokeWidth / 2) - 1; // Leave a tiny margin
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;
    
    let svg = `<svg width="100%" height="100%" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">`;
    
    // Background Circle (Track)
    svg += `
        <circle cx="${center}" cy="${center}" r="${radius}" 
                fill="none" 
                stroke="var(--border-color)" 
                stroke-width="${strokeWidth}">
        </circle>
    `;
    
    // Progress Circle
    svg += `
        <circle cx="${center}" cy="${center}" r="${radius}" 
                fill="none" 
                stroke="${color}" 
                stroke-width="${strokeWidth}"
                stroke-linecap="round"
                stroke-dasharray="${circumference}"
                stroke-dashoffset="${circumference}"
                transform="rotate(-90 ${center} ${center})"
                style="transition: stroke-dashoffset 1.5s cubic-bezier(0.1, 0.8, 0.2, 1); transition-delay: 0.1s;"
                class="gauge-circle-progress">
        </circle>
    `;
    
    // Inner Text (only if not hidden)
    if (!hideText) {
        svg += `
            <text x="${center}" y="${center}" 
                  font-family="var(--font-sans)" 
                  font-size="11px" 
                  font-weight="800" 
                  fill="var(--text-primary)" 
                  text-anchor="middle" 
                  dy="0.38em">
                ${Math.round(percentage)}%
            </text>
        `;
    }
    
    svg += '</svg>';
    container.innerHTML = svg;
    
    // Force DOM trigger for animation
    setTimeout(() => {
        const circle = container.querySelector('.gauge-circle-progress');
        if (circle) {
            circle.style.strokeDashoffset = strokeDashoffset;
        }
    }, 50);
}
