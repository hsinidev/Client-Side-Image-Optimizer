import React, { useState } from 'react';

const SeoArticle: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-4 sm:p-8 shadow-2xl shadow-purple-900/20">
      <article className="prose prose-invert lg:prose-xl mx-auto max-w-4xl text-gray-300 prose-headings:text-purple-400 prose-a:text-green-400 hover:prose-a:text-green-300 prose-strong:text-white prose-blockquote:border-l-purple-500">
        <style>{`
          .prose a { text-decoration: none; transition: text-decoration 0.2s ease-in-out; }
          .prose a:hover { text-decoration: underline; }
          .prose h2, .prose h3 { scroll-margin-top: 80px; }
          .article-content {
            max-height: 2000px;
            overflow: hidden;
            transition: max-height 0.7s ease-in-out;
          }
          .article-content.collapsed {
            max-height: 10rem; /* Show about 2 lines + title */
            position: relative;
          }
          .article-content.collapsed::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 0;
            right: 0;
            height: 5rem;
            background: linear-gradient(to top, rgba(17, 24, 39, 0.8), transparent);
          }
          .custom-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 2em;
            margin-bottom: 2em;
            background-color: rgba(17, 24, 39, 0.6);
            border: 1px solid #4a044e;
          }
          .custom-table th, .custom-table td {
            padding: 12px 15px;
            text-align: left;
            border-bottom: 1px solid #4a044e;
          }
          .custom-table th {
            background-color: #4a044e;
            color: #fff;
            font-weight: bold;
          }
          .custom-table tbody tr {
            transition: background-color 0.2s ease;
          }
          .custom-table tbody tr:hover {
            background-color: rgba(55, 65, 81, 0.6);
          }
          .custom-table tbody td {
             color: #d1d5db;
          }
        `}</style>

        <div className={`article-content ${!isExpanded ? 'collapsed' : ''}`}>
          <h1>The Ultimate Guide to Client-Side Image Optimization for Core Web Vitals</h1>
          
          <p className="lead">In the digital age, website performance is not just a technical metric—it's a cornerstone of user experience and a critical factor for search engine optimization (SEO). Large, unoptimized images are one of the biggest culprits behind slow-loading pages. This comprehensive guide will delve into the world of client-side image optimization...</p>

          {isExpanded && (
            <>
              <div className="bg-gray-800 border border-purple-500 rounded-lg p-6 my-8">
                <h2 id="toc" className="!mt-0">Table of Contents</h2>
                <ul className="list-disc space-y-2 pl-5">
                    <li><a href="#why-images-slow-down-websites">Why Large Images Are the Enemy of a Fast Website</a></li>
                    <li><a href="#core-web-vocals">Understanding Core Web Vitals and the LCP Problem</a></li>
                    <li><a href="#client-side-vs-server-side">Client-Side vs. Server-Side Optimization: A Paradigm Shift</a></li>
                    <li><a href="#how-it-works-canvas">How It Works: The Magic of the HTML Canvas API</a></li>
                    <li><a href="#jpg-vs-png">Choosing the Right Format: JPG vs. PNG</a></li>
                    <li><a href="#best-practices">Best Practices for Image SEO</a></li>
                    <li><a href="#data-table">Data Deep Dive: Quality vs. File Size</a></li>
                    <li><a href="#faq">Frequently Asked Questions (FAQ)</a></li>
                </ul>
              </div>

              <h2 id="why-images-slow-down-websites">Why Large Images Are the Enemy of a Fast Website</h2>
              <p>
                Images are essential for creating engaging and visually appealing web content. However, they come with a significant cost: file size. A single high-resolution photograph taken with a modern smartphone can easily exceed 5 MB. When a user visits a webpage, their browser must download every asset, including HTML, CSS, JavaScript, and all images. The larger these files are, the longer the download process takes.
              </p>
              
              <h2 id="core-web-vitals">Understanding Core Web Vitals and the LCP Problem</h2>
              <p>
                In 2021, Google rolled out the Page Experience update, making Core Web Vitals a significant ranking factor. These are a set of specific metrics that Google considers crucial for delivering a good user experience. The three primary Core Web Vitals are:
              </p>
              <ul>
                <li><strong>Largest Contentful Paint (LCP):</strong> Measures loading performance. It marks the point in the page load timeline when the page's main content—typically the largest image or text block—has likely loaded. To provide a good user experience, LCP should occur within 2.5 seconds of when the page first starts loading.</li>
                <li><strong>First Input Delay (FID):</strong> Measures interactivity. It quantifies the experience users feel when trying to interact with a non-responsive page.</li>
                <li><strong>Cumulative Layout Shift (CLS):</strong> Measures visual stability. It helps quantify how often users experience unexpected layout shifts.</li>
              </ul>
              <p>
                Unoptimized images are the primary cause of poor LCP scores. If the largest element on the screen is a massive image file, the browser will struggle to download and render it within the 2.5-second threshold, leading to a "Needs Improvement" or "Poor" rating from Google. This can directly harm your search engine rankings, making your site less visible to potential visitors.
              </p>

              <h2 id="client-side-vs-server-side">Client-Side vs. Server-Side Optimization: A Paradigm Shift</h2>
              <p>
                Traditionally, image optimization has been a server-side task. While effective, this approach consumes server resources and raises privacy concerns.
              </p>
              <blockquote>
                Client-side optimization flips this model on its head. Instead of relying on a server, it uses the power of the user's own browser to perform the compression.
              </blockquote>
              
              <h2 id="how-it-works-canvas">How It Works: The Magic of the HTML Canvas API</h2>
              <p>
                The core technology that enables client-side image optimization is the HTML <code>&lt;canvas&gt;</code> element. The Canvas API provides a way to draw graphics on the fly via JavaScript. When you call <code>canvas.toBlob(callback, 'image/jpeg', 0.8)</code>, the browser's internal, highly optimized image encoding engine takes the raw pixel data from the canvas and runs it through a JPEG compression algorithm at 80% quality. The resulting binary data (the Blob) is the new, smaller image file.
              </p>

              <h2 id="jpg-vs-png">Choosing the Right Format: JPG vs. PNG</h2>
              <p>
                Understanding the fundamental differences between image formats is key to effective optimization. JPG uses lossy compression and is best for photos. PNG uses lossless compression and is ideal for graphics needing transparency.
              </p>

              <h2 id="best-practices">Best Practices for Image SEO</h2>
              <p>
                Optimizing your images isn't just about file size; it's also about making them understandable to search engines. Use descriptive file names, write compelling alt text, serve responsive images, and implement lazy loading.
              </p>

              <h2 id="data-table">Data Deep Dive: Quality vs. File Size</h2>
              <p>
                To illustrate the impact of compression, let's look at a hypothetical 5.2 MB photograph being compressed to JPEG at various quality levels.
              </p>
              <div className="overflow-x-auto not-prose">
                <table className="custom-table">
                  <thead>
                    <tr>
                      <th>Quality Setting</th>
                      <th>Resulting File Size</th>
                      <th>Savings Percentage</th>
                      <th>Typical Use Case</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>100% (Original)</td>
                      <td>5.2 MB</td>
                      <td>0%</td>
                      <td>Archival, print</td>
                    </tr>
                    <tr>
                      <td>90%</td>
                      <td>2.1 MB</td>
                      <td>59.6%</td>
                      <td>High-quality hero images</td>
                    </tr>
                    <tr>
                      <td>80%</td>
                      <td>1.1 MB</td>
                      <td className="font-bold text-green-400">78.8%</td>
                      <td>Excellent for most web use</td>
                    </tr>
                    <tr>
                      <td>60%</td>
                      <td>650 KB</td>
                      <td>87.5%</td>
                      <td>Good for blog posts, product images</td>
                    </tr>
                    <tr>
                      <td>40%</td>
                      <td>380 KB</td>
                      <td>92.7%</td>
                      <td>Aggressive, for thumbnails</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                As you can see, the most significant file size reductions happen in the higher quality ranges. Dropping from 100% to 80% quality reduces the file size by nearly 80% with a visual difference that is often imperceptible to the human eye.
              </p>

              <h2 id="faq">Frequently Asked Questions (FAQ)</h2>
              <h3>What is client-side image optimization?</h3>
              <p>It's the process of compressing images directly in your browser using JavaScript, ensuring privacy and reducing server load.</p>
              <h3>How does image compression affect Core Web Vitals?</h3>
              <p>It significantly improves the Largest Contentful Paint (LCP) by reducing image file sizes, which helps pages load faster.</p>
              <h3>Is it better to use JPG or PNG for web images?</h3>
              <p>JPG is better for photographs. PNG is ideal for graphics that need transparency or sharp lines.</p>
            </>
          )}
        </div>

        <div className="text-center mt-6">
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="bg-purple-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-purple-700 transition-all duration-300"
          >
            {isExpanded ? 'Show Less' : 'Read Full Article'}
          </button>
        </div>
      </article>
    </div>
  );
};

export default SeoArticle;