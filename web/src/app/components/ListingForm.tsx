import React, { useState } from 'react';
import { listingService } from '../services/api';

interface ListingFormProps {
  onSuccess: () => void;
}

export default function ListingForm({ onSuccess }: ListingFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [location, setLocation] = useState('');
  const [images, setImages] = useState<FileList | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('price', price);
    formData.append('location', location);
    
    if (images) {
      for (let i = 0; i < images.length; i++) {
        formData.append('images', images[i]);
      }
    }

    try {
      await listingService.create(formData);
      onSuccess();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <p className="text-red-500 text-sm">{error}</p>}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          type="text"
          placeholder="Title (e.g. Modern Villa)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="p-2 border rounded text-sm outline-none focus:border-blue-500"
          required
          minLength={5}
          maxLength={100}
        />
        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="p-2 border rounded text-sm outline-none focus:border-blue-500"
          required
        />
        <input
          type="number"
          placeholder="Price ($)"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="p-2 border rounded text-sm outline-none focus:border-blue-500"
          required
          min={0}
        />
        <input
          type="file"
          multiple
          onChange={(e) => setImages(e.target.files)}
          className="p-2 border rounded text-sm"
          accept="image/*"
        />
      </div>
      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full p-2 border rounded text-sm min-h-[100px] outline-none focus:border-blue-500"
        required
        minLength={20}
      />
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white p-2 rounded font-bold hover:bg-blue-700 disabled:bg-blue-300 transition-colors"
      >
        {loading ? 'Creating...' : 'Submit Listing'}
      </button>
    </form>
  );
}
