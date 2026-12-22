import React, { useEffect, useState } from 'react';
import axiosInstance from '../api/axiosInstance';
import { useParams } from 'react-router-dom';

const ArticleDetailspage = () => {

  const { id } = useParams();
  const [blogdata, setBlogdata] = useState([]);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await axiosInstance.get(`blog-detail?blogId=${id}`);
        setBlogdata(res.data.data);
      } catch (error) {
        console.error("Error fetching blogs:", error);
      }
    };

    fetchBlogs();
  }, []);
  console.log("blogdata", blogdata);



  // 
  const article = {
    title: blogdata?.title,
    category: blogdata?.categoryId?.categoryName || "Uncategorized",
    readTime: "11 min read",
    author: blogdata?.addedBy?.fullName || "Unknown",
    date: blogdata?.addedDate,
    imageUrl: blogdata?.blogImage?.[0] || " ",
    inlineImageUrl: blogdata?.blogImage?.[1] || " ",
    description: blogdata?.description,
    bodyParagraphs: [
      blogdata?.description,
     ],
    sections: [
      {
        heading: " Highlights",
        content: [
          `This blog belongs to the category: ${blogdata?.categoryId?.categoryName || " "}.`,
          "Modern tools allow users to interact with content more effectively than ever."
        ]
      }
    ]
  };



  return (
    <div className="bg-white text-black min-h-screen">
      {/* Top Banner Section */}
      <div className="relative bg-black text-white">
        {/* Decorative Red Accent Shapes */}
        <div className="absolute top-0 left-0 w-48 h-12 bg-red-600 rounded-br-full z-10"></div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2">
          {/* Left Image */}
          <div className="h-72 md:h-96 overflow-hidden">
            <img
              src={article.imageUrl}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Header Content */}
          <div className="bg-red-600 p-8 md:p-12 flex flex-col justify-center text-white">
            <span className="text-xs uppercase tracking-widest font-semibold mb-3">
              {article.category} — {article.readTime}
            </span>
            <h1 className="text-3xl md:text-4xl font-bold leading-tight">
              {article.title}
            </h1>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="max-w-5xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-12">

        {/* Sidebar Metadata */}
        <div className="md:col-span-1 border-b md:border-b-0 md:border-r border-gray-200 pb-6 md:pb-0 space-y-6 text-sm">
          {/* <div>
            <p className="text-gray-500 uppercase tracking-wider text-xs font-semibold">Author</p>
            <p className="font-medium text-black mt-1">{article.author}</p>
          </div> */}
          <div>
            <p className="text-gray-500 uppercase tracking-wider text-xs font-semibold">Date</p>
            <p className="font-medium text-black mt-1">{article.date}</p>
          </div>
          {/* <div>
            <p className="text-gray-500 uppercase tracking-wider text-xs font-semibold">Category</p>
            <p className="font-medium text-black mt-1">{article.category}</p>
          </div> */}
          <div>
            <p className="text-gray-500 uppercase tracking-wider text-xs font-semibold mb-2">Share</p>
            <div className="flex space-x-4">
              <a href="#facebook" className="text-black hover:text-red-600 font-bold">f</a>
              <a href="#twitter" className="text-black hover:text-red-600 font-bold">t</a>
            </div>
          </div>
        </div>

        {/* Article Body */}
        <div className="md:col-span-3 space-y-6 text-gray-800 leading-relaxed">
          {/* Initial Paragraphs */}
          {article.bodyParagraphs && article.bodyParagraphs.map((para, index) => (
            <p key={index} className={index === 0 ? "text-lg font-medium text-black" : ""}>
              {para}
            </p>
          ))}

          {/* Sections with Headings and Paragraphs */}
          {article.sections && article.sections.map((section, sIndex) => (
            <div key={sIndex} className="space-y-6">
              <h2 className="text-2xl font-bold text-black pt-4 border-t border-gray-200">
                {section.heading}
              </h2>
              {section.content.map((text, cIndex) => (
                <p key={cIndex}>{text}</p>
              ))}
            </div>
          ))}

          {/* Inline Image Section */}
          <div className="pt-6">
            <img
              src={article.inlineImageUrl}
              alt="Inline section view"
              className="w-full h-72 object-cover rounded shadow-md border border-gray-200"
            />
          </div>
        </div>

      </div>
    </div>
  );
};

export default ArticleDetailspage;