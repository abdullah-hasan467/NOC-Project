import { useState } from 'react';
import { Star } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAppStore } from '../../store/appStore';
import { useAuthStore } from '../../store/authStore';

interface FavoriteButtonProps {
  id: string;
  className?: string;
}

export default function FavoriteButton({ id, className = '' }: FavoriteButtonProps) {
  const { favorites, toggleFavorite } = useAppStore();
  const { user } = useAuthStore();
  const canFavorite = user?.permissions.canAddFavorites;
  const isFav = favorites.includes(id);
  const [animating, setAnimating] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!canFavorite) {
      toast.error('Read-only mode - favorites disabled');
      return;
    }
    setAnimating(true);
    toggleFavorite(id);
    setTimeout(() => setAnimating(false), 300);
  };

  return (
    <button
      onClick={handleClick}
      className={`p-1.5 rounded-lg transition-all duration-200 ${animating ? 'scale-125' : 'scale-100'}
        ${isFav
          ? canFavorite
            ? 'text-yellow-400 bg-yellow-500/20'
            : 'text-yellow-500/50 bg-yellow-500/10'
          : canFavorite
            ? 'text-slate-500 hover:text-yellow-400 hover:bg-yellow-500/10'
            : 'text-slate-600 cursor-not-allowed'
        } ${className}`}
      title={isFav ? 'Remove from favorites' : canFavorite ? 'Add to favorites' : 'Read-only - favorites disabled'}
    >
      <Star size={14} fill={isFav ? 'currentColor' : 'none'} />
    </button>
  );
}
