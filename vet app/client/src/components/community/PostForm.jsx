import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPost } from '../../apis/posts/postApis';
import { Upload } from 'antd';
import { PlusOutlined } from '@ant-design/icons';

const PostForm = () => {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    images: []
  });
  const [fileList, setFileList] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = ({ fileList: newFileList }) => {
    setFileList(newFileList);
    // Convert files to base64 or prepare for upload
    const images = newFileList.map(file => file.originFileObj);
    setFormData(prev => ({
      ...prev,
      images
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!formData.title.trim() || !formData.content.trim()) {
      setError('Title and content are required');
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Create FormData for file uploads
      const postFormData = new FormData();
      postFormData.append('title', formData.title);
      postFormData.append('content', formData.content);
      
      formData.images.forEach((image, index) => {
        postFormData.append(`images`, image);
      });

      await createPost(postFormData);
      navigate('/community'); // Redirect to community page after successful post
    } catch (err) {
      console.error('Failed to create post:', err);
      setError(err.response?.data?.message || 'Failed to create post. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const uploadButton = (
    <div>
      <PlusOutlined />
      <div style={{ marginTop: 8 }}>Upload</div>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">Create New Post</h1>
      
      {error && <div className="alert alert-error mb-4">{error}</div>}
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="form-control">
          <label className="label">
            <span className="label-text">Title</span>
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Post title"
            className="input input-bordered w-full"
            maxLength={100}
            required
          />
        </div>
        
        <div className="form-control">
          <label className="label">
            <span className="label-text">Content</span>
          </label>
          <textarea
            name="content"
            value={formData.content}
            onChange={handleChange}
            placeholder="What's on your mind?"
            className="textarea textarea-bordered h-32 w-full"
            required
          />
        </div>
        
        <div className="form-control">
          <label className="label">
            <span className="label-text">Images (Optional)</span>
          </label>
          <Upload
            listType="picture-card"
            fileList={fileList}
            onChange={handleImageChange}
            beforeUpload={() => false} // Prevent auto upload
            accept="image/*"
            multiple
          >
            {fileList.length >= 4 ? null : uploadButton}
          </Upload>
          <p className="text-sm text-gray-500 mt-1">You can upload up to 4 images</p>
        </div>
        
        <div className="flex justify-end space-x-3 pt-4">
          <button
            type="button"
            onClick={() => navigate('/community')}
            className="btn btn-ghost"
            disabled={isSubmitting}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Posting...' : 'Post'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default PostForm;