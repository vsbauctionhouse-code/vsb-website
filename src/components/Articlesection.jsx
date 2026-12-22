import React, { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';

const Articlesection = () => {
  const navigate = useNavigate();
  const [blogdata, setBlogdata] = useState([]);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await axiosInstance.get('/blog-list');
        setBlogdata(res.data.data);
      } catch (error) {
        console.error("Error fetching blogs:", error);
      }
    };

    fetchBlogs();
  }, []);





  // console.log("blogdata",blogdata);

  const articles = blogdata.map((item) => (

    {
      id: item._id,
      date: item.addedDate ? item.addedDate.split('T')[0] : '',
      title: item.title,
      image: item.blogImage,
    }
  ))







  return (
    <section className="  hidden sm:block            bg-white py-20 px-6 ">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-4xl font-bold mb-4">
            Exploring Our Article
          </h2>
          <p className="text-gray-500  max-w-2xl mx-auto">
            Feel free adapt this based on the specific managed services, features
          </p>
        </div>

        {/* Article Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <div
              onClick={() => navigate(`/articledetails/${article.id}`)}

              key={article.id} className="group cursor-pointer">
              {/* Image Container with Date Label */}
              <div className="relative overflow-hidden rounded-sm mb-6 aspect-[4/3]">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute bottom-0 right-0 bg-white text-[#B90101]/73 text-xs font-bold px-4 py-2 rounded-tl-xl border-t border-l border-red-100">
                  {article.date}
                </div>
              </div>

              {/* Content */}
              <div className="space-y-3 px-2">
                {/* <div className="flex items-center gap-2 text-[11px] font-bold tracking-widest ">
                  <span className="text-gray-800 uppercase">{article.category}</span>
                  <span className="text-gray-300">•</span>
                  {/* <span className="text-[#B90101]/50">Comment ({article.comments})</span> 
                </div> */}

                <h3 className="text-xl font-bold text-gray-900 leading-snug group-hover:text-red-700 transition-colors">
                  {article.title}
                </h3>

                <button

                  className="flex items-center gap-1 text-sm font-bold text-gray-800 pt-2 border-b-2 border-transparent hover:border-red-700 transition-all">
                  Read More <ArrowDownRight size={16} />

                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Articlesection;