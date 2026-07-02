export const getImageUrl = (path) => {
  if (!path) return 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=400&auto=format&fit=crop'; // fallback default anime banner
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  // Remove duplicate slashes if any
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `https://localhost:7162${cleanPath}`;
};

export default getImageUrl;
