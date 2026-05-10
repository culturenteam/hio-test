
import React from 'react';
import { useData } from '../../context/DataContext';
import { BlogPost } from '../../types';

const BlogPostCard: React.FC<{ post: BlogPost }> = ({ post }) => (
  <div className="bg-white rounded-lg shadow-lg overflow-hidden">
    <div className="p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-2">{post.title}</h3>
      <p className="text-sm text-gray-500 mb-4">By {post.author} on {post.date}</p>
      <p className="text-gray-600 mb-4">{post.content.substring(0, 120)}...</p>
      <a href={`#blog/${post.slug}`} className="font-bold text-indigo-600 hover:text-indigo-800">Read More</a>
    </div>
  </div>
);

const BlogPage: React.FC = () => {
  const { blogPosts } = useData();

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">From Our Blog</h2>
          <p className="text-gray-600 mt-4 text-lg">Latest news, tips, and insights.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {blogPosts.map(post => (
            <BlogPostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogPage;
