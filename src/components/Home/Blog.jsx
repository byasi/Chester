import React from 'react';
import blogs from '../../database/blogData'; // Import the blog data

const Blog = () => {
    return (
        <div className="home-blog-area section-padding30">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-lg-7 col-md-10">
                        {/* Section Title */}
                        <div className="section-tittle text-center mb-70">
                            <span>Some of Our staff working</span>
                            <h2>Below are some of our dear staff members</h2>
                        </div>
                    </div>
                </div>
                <div className="row">
                    {blogs.map((blog) => (
                        <div key={blog.id} className="col-xl-6 col-lg-6 col-md-6">
                            {/* single-blog */}
                            <div className="single-blogs mb-30">
                                <div className="blog-images">
                                    <img src={blog.image} alt={blog.title} />
                                </div>
                                <div className="blog-captions">
                                    <span>{blog.date}</span>
                                    <h2><a href={blog.detailLink}>{blog.title}</a></h2>
                                    {/* <p>by {blog.author}</p> */}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Blog; 