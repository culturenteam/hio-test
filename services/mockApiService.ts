
import { Product, BlogPost, PageContent } from '../types';

const initialProducts: Product[] = [
  { id: 1, name: 'Standard Service', description: 'Our essential service package for all your basic needs.', price: 50, imageUrl: 'https://picsum.photos/seed/service1/600/400' },
  { id: 2, name: 'Premium Package', description: 'An advanced package with premium features and support.', price: 99, imageUrl: 'https://picsum.photos/seed/service2/600/400' },
  { id: 3, name: 'Enterprise Solution', description: 'A complete, tailor-made solution for large businesses.', price: 249, imageUrl: 'https://picsum.photos/seed/service3/600/400' },
];

const initialBlogPosts: BlogPost[] = [
  { id: 1, title: 'Welcome to Our New Website!', content: 'We are excited to launch our new online platform. Explore our services and let us know what you think!', author: 'Jane Doe', date: 'October 26, 2023', slug: 'welcome-to-our-new-website' },
  { id: 2, title: '5 Tips for Small Business Success', content: 'Here are five tips that can help your small business thrive in today\'s competitive market. Tip one is...', author: 'John Smith', date: 'October 20, 2023', slug: '5-tips-for-small-business-success' },
];

const initialPageContent: PageContent = {
  home: {
    heroTitle: 'Innovative Solutions for Your Business',
    heroSubtitle: 'We provide top-tier services to help you grow and succeed. Let\'s build the future together.'
  },
  about: {
    title: 'About Our Company',
    content: 'Founded in 2023, our mission has been to empower small businesses with the tools they need to succeed. Our team of experts is dedicated to providing quality and innovation.'
  },
  contact: {
    email: 'contact@business.com',
    phone: '(555) 123-4567',
  }
};

const SIMULATED_DELAY = 500;

// We use local copies to simulate a database that can be 'updated'
let productsDB = [...initialProducts];
let blogPostsDB = [...initialBlogPosts];
let pageContentDB = JSON.parse(JSON.stringify(initialPageContent));


export const getProducts = (): Promise<Product[]> => {
  return new Promise(resolve => setTimeout(() => resolve(productsDB), SIMULATED_DELAY));
};

export const getBlogPosts = (): Promise<BlogPost[]> => {
  return new Promise(resolve => setTimeout(() => resolve(blogPostsDB), SIMULATED_DELAY));
};

export const getPageContent = (): Promise<PageContent> => {
  return new Promise(resolve => setTimeout(() => resolve(pageContentDB), SIMULATED_DELAY));
};
