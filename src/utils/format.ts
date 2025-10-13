export function getYouTubeVideoId(url: string): string {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : '';
}

export function formatCommaSeparatedList(value: string | undefined): string {
    if (!value) return '';
    
    // Split by comma and handle potential whitespace
    const items = value.split(',')
        .map(item => item.trim())
        .filter(item => item.length > 0); // Remove empty items
    
    // Use the same connector formatting as the timing function
    if (items.length === 0) return '';
    if (items.length === 1) return items[0];
    if (items.length === 2) return `${items[0]} and ${items[1]}`;
    return `${items.slice(0, -1).join(', ')}, and ${items[items.length - 1]}`;
}

export function formatStretchTiming(timing: string): string {
    const time = Number(timing);
    if (isNaN(time) || time <= 0) return timing; // Return original string if not a valid positive number

    const formatUnit = (value: number, unit: string): string => {
        return value === 1 ? `1 ${unit}` : `${value} ${unit}s`;
    };

    const formatWithConnectors = (parts: string[]): string => {
        if (parts.length === 0) return '';
        if (parts.length === 1) return parts[0];
        if (parts.length === 2) return `${parts[0]} and ${parts[1]}`;
        return `${parts.slice(0, -1).join(', ')}, and ${parts[parts.length - 1]}`;
    };

    const seconds = time % 60;
    const minutes = Math.floor((time % 3600) / 60);
    const hours = Math.floor(time / 3600);

    const timeParts: string[] = [];
    if (hours > 0) timeParts.push(formatUnit(hours, 'hour'));
    if (minutes > 0) timeParts.push(formatUnit(minutes, 'minute'));
    if (seconds > 0) timeParts.push(formatUnit(seconds, 'second'));

    return formatWithConnectors(timeParts);
}