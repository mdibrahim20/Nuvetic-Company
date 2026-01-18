import { useState, useEffect } from 'react';
import { homepageContentAPI } from '../utils/homepageContent';
import HomePage from './HomePage';

/**
 * HomePageWrapper
 * This wrapper loads dynamic content from localStorage and passes it to HomePage
 * HomePage can still use its current structure but with dynamic data
 */

const HomePageDynamic = () => {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    try {
      setLoading(true);
      const dynamicContent = await homepageContentAPI.getContent();
      setContent(dynamicContent);
    } catch (error) {
      console.error('Error loading homepage content:', error);
    } finally {
      setLoading(false);
    }
  };

  // Reload content when window gains focus (in case admin edited it)
  useEffect(() => {
    const handleFocus = async () => {
      try {
        const dynamicContent = await homepageContentAPI.getContent();
        setContent(dynamicContent);
      } catch (error) {
        console.error('Error reloading homepage content:', error);
      }
    };
    
    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, []);

  if (loading || !content) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
          <div className="text-slate-400 text-lg">Loading content...</div>
        </div>
      </div>
    );
  }

  // Pass dynamic content as props to HomePage
  return <HomePage content={content} />;
};

export default HomePageDynamic;
