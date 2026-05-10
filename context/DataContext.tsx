
import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { Product, BlogPost, PageContent } from '../types';
import { getProducts, getBlogPosts, getPageContent as fetchPageContent } from '../services/mockApiService';

interface DataContextType {
  products: Product[];
  blogPosts: BlogPost[];
  pageContent: PageContent | null;
  loading: boolean;
  updateProduct: (productId: number, updatedProduct: Partial<Product>) => void;
  addBlogPost: (post: Omit<BlogPost, 'id' | 'date' | 'slug'>) => void;
  updatePageContent: (section: keyof PageContent, newContent: Partial<PageContent[keyof PageContent]>) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [pageContent, setPageContent] = useState<PageContent | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const [productsData, blogPostsData, pageContentData] = await Promise.all([
          getProducts(),
          getBlogPosts(),
          fetchPageContent(),
        ]);
        setProducts(productsData);
        setBlogPosts(blogPostsData);
        setPageContent(pageContentData);
      } catch (error) {
        console.error("Failed to load initial data:", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const updateProduct = useCallback((productId: number, updatedProductData: Partial<Product>) => {
    setProducts(prevProducts =>
      prevProducts.map(p =>
        p.id === productId ? { ...p, ...updatedProductData } : p
      )
    );
  }, []);

  const addBlogPost = useCallback((post: Omit<BlogPost, 'id' | 'date' | 'slug'>) => {
    setBlogPosts(prevPosts => {
      const newPost: BlogPost = {
        ...post,
        id: prevPosts.length > 0 ? Math.max(...prevPosts.map(p => p.id)) + 1 : 1,
        date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
        slug: post.title.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, ''),
      };
      return [newPost, ...prevPosts];
    });
  }, []);

  const updatePageContent = useCallback((section: keyof PageContent, newContent: Partial<PageContent[keyof PageContent]>) => {
    setPageContent(prevContent => {
      if (!prevContent) return null;
      return {
        ...prevContent,
        [section]: {
          ...prevContent[section],
          ...newContent,
        },
      };
    });
  }, []);

  const value = {
    products,
    blogPosts,
    pageContent,
    loading,
    updateProduct,
    addBlogPost,
    updatePageContent,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};

export const useData = (): DataContextType => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
