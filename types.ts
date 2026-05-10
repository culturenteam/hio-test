
export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
}

export interface BlogPost {
  id: number;
  title: string;
  content: string;
  author: string;
  date: string;
  slug: string;
}

export interface PageContent {
  home: {
    heroTitle: string;
    heroSubtitle: string;
  };
  about: {
    title: string;
    content: string;
  };
  contact: {
    email: string;
    phone: string;
  }
}
