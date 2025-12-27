
import React, { useState } from 'react';
import { PixelArtImage } from './types';
import { GET_STATUS, ADMIN_NAME } from './constants';

interface ImageCardProps {
  image: PixelArtImage;
  currentUser: string | null;
  onLike: (id: string) => void;
  onComment: (id: string, text: string, author: string) => void;
  onDelete: (id: string, firebaseId?: string) => void;
  onLoginPrompt: () => void;
}

export const ImageCard: React.FC<ImageCardProps> = ({ image, currentUser, onLike, onComment, onDelete, onLoginPrompt }) => {
  const [commentText, setCommentText] = useState('');
  const status = GET_STATUS(image.likes || 0);
  const isAdmin = currentUser === ADMIN_NAME;
  const isOwner = currentUser === image.creator;

  const handleComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) { onLoginPrompt(); return; }
    if (commentText.trim()) {
      onComment(image.id, commentText, currentUser);
      setCommentText('');
    }
  };

  return (
    <div className="bg-white rounded-[2rem] shadow-xl overflow-hidden border-4 border-white group transition-all hover:shadow-2xl">
      <div className="relative aspect-square">
        <div className={`absolute top-4 left-4 ${status.color} px-3 py-1 rounded-full text-[10px] font-black z-10 shadow-md`}>{status.icon} {status.label}</div>
        {(isAdmin || isOwner) && (
          <button onClick={() => onDelete(image.id, (image as any).firebaseId)} className="absolute top-4 right-4 bg-red-500 text-white p-2 rounded-xl z-20 opacity-0 group-hover:opacity-100 transition-opacity">삭제</button>
        )}
        <img src={image.url} className="w-full h-full object-cover pixelated" alt={image.title} />
      </div>
      <div className="p-5">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="font-bold text-lg text-indigo-900">{image.title}</h3>
            <p className="text-indigo-400 text-xs">작성자: {image.creator}</p>
          </div>
          <button onClick={() => onLike(image.id)} className="flex flex-col items-center group/like">
            <span className="text-2xl transform group-active/like:scale-150 transition-transform">❤️</span>
            <span className="text-[10px] font-black">{image.likes || 0}</span>
          </button>
        </div>
        <div className="max-h-32 overflow-y-auto mb-4 space-y-2 custom-scrollbar">
          {(image.comments || []).map(c => (
            <div key={c.id} className="text-xs bg-indigo-50 p-2 rounded-xl">
              <span className="font-bold text-indigo-600 mr-2">{c.author}</span>
              <span className="text-slate-600">{c.text}</span>
            </div>
          ))}
        </div>
        <form onSubmit={handleComment} className="flex space-x-2">
          <input className="flex-grow bg-slate-50 border-2 border-indigo-50 rounded-xl p-2 text-xs focus:border-indigo-400 outline-none transition-all" value={commentText} onChange={e => setCommentText(e.target.value)} placeholder="댓글 쓰기..." />
          <button className="bg-indigo-600 text-white px-3 py-1 rounded-xl text-xs font-bold hover:bg-indigo-700">전송</button>
        </form>
      </div>
    </div>
  );
};
