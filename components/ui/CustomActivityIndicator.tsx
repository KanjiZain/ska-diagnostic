interface ActivityIndicatorProps {
  size?: 'sm' | 'md' | 'lg'
  color?: 'white' | 'black' | 'gray'
}

const sizes = {
  sm: 'w-4 h-4',
  md: 'w-6 h-6',
  lg: 'w-8 h-8',
}

const colors = {
  white: 'border-white border-t-transparent',
  black: 'border-black border-t-transparent',
  gray: 'border-gray-400 border-t-transparent',
}

export default function ActivityIndicator({ size = 'md', color = 'black' }: ActivityIndicatorProps) {
  return (
    <div
      className={`${sizes[size]} ${colors[color]} border-2 rounded-full animate-spin`}
      role="status"
      aria-label="Loading"
    />
  )
}
