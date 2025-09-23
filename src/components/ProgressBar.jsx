import { Progress } from '../components/ui/progress';

export default function ProgressBar({
  current,
  total,
  label,
  showPercentage = true,
  color = 'primary',
  size = 'md'
}) {
  const percentage = total > 0 ? Math.round((current / total) * 100) : 0;
  
  const sizeClasses = {
    sm: 'h-2',
    md: 'h-3',
    lg: 'h-4'
  };

  const colorClasses = {
    primary: 'from-primary to-accent',
    green: 'from-green-400 to-emerald-500',
    orange: 'from-orange-400 to-red-500',
    blue: 'from-blue-400 to-cyan-500'
  };

  return (
    <div className="w-full" data-testid="progress-bar">
      {(label || showPercentage) && (
        <div className="flex justify-between text-sm mb-2">
          {label && <span className="text-muted-foreground">{label}</span>}
          {showPercentage && (
            <span className={`font-medium ${
              color === 'primary' ? 'text-primary' : 
              color === 'green' ? 'text-green-400' : 
              color === 'orange' ? 'text-orange-400' : 
              'text-blue-400'
            }`}>
              {percentage}%
            </span>
          )}
        </div>
      )}
      
      <div className={`relative ${sizeClasses[size]} bg-secondary rounded-full overflow-hidden`}>
        <div
          className={`absolute inset-0 bg-gradient-to-r ${colorClasses[color]} rounded-full transition-all duration-1000 ease-out`}
          style={{ width: `${percentage}%` }}
        />
        {size === 'lg' && (
          <div className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">
            {current} / {total}
          </div>
        )}
      </div>
      
      {size !== 'lg' && (
        <div className="flex justify-between text-xs text-muted-foreground mt-1">
          <span>{current} completed</span>
          <span>{total} total</span>
        </div>
      )}
    </div>
  );
}