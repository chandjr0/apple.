// Format date to short format
export function formatDateShort(iso) {
    const date = new Date(iso);
    return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    });
}

// Format currency with proper locale
export function formatCurrency(n) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(n);
}

// Format percentage with 1 decimal place
export function formatPercent(n) {
    return `${n.toFixed(1)}%`;
}

// Simple class name joiner that skips falsy values
export function clsx(...parts) {
    return parts.filter(Boolean).join(' ');
}

// Format number with proper locale
export function formatNumber(n) {
    return new Intl.NumberFormat('en-US').format(n);
} 