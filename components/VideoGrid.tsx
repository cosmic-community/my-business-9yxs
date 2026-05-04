import { Video } from '@/types';
import VideoCard from './VideoCard';

export default function VideoGrid({ videos }: { videos: Video[] }) {
  if (!videos || videos.length === 0) {
    return <p className="text-center text-stone-600">No videos available.</p>;
  }

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
      {videos.map((video) => (
        <VideoCard key={video.id} video={video} />
      ))}
    </div>
  );
}