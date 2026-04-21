import { useState } from 'react';
import { Search, Filter, Grid2x2 as Grid, List, Upload, Image, Video, Trash2, MoreHorizontal, Download, Copy, Tag, X, Check } from 'lucide-react';

interface MediaItem {
  id: string;
  name: string;
  url: string;
  type: 'image' | 'video';
  size: string;
  dimensions: string;
  tags: string[];
  uploadedAt: string;
  usedIn: number;
}

const mockMedia: MediaItem[] = [
  { id: '1', name: 'product-hero.jpg', url: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?w=400&h=400&fit=crop', type: 'image', size: '2.4 MB', dimensions: '1920×1080', tags: ['product', 'hero'], uploadedAt: '2 days ago', usedIn: 3 },
  { id: '2', name: 'team-photo.jpg', url: 'https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?w=400&h=400&fit=crop', type: 'image', size: '1.8 MB', dimensions: '1080×1080', tags: ['team', 'culture'], uploadedAt: '3 days ago', usedIn: 1 },
  { id: '3', name: 'office-space.jpg', url: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?w=400&h=400&fit=crop', type: 'image', size: '3.1 MB', dimensions: '1200×800', tags: ['office', 'workspace'], uploadedAt: '5 days ago', usedIn: 0 },
  { id: '4', name: 'brand-campaign.jpg', url: 'https://images.pexels.com/photos/3861972/pexels-photo-3861972.jpeg?w=400&h=400&fit=crop', type: 'image', size: '4.2 MB', dimensions: '2400×1600', tags: ['brand', 'campaign'], uploadedAt: '1 week ago', usedIn: 5 },
  { id: '5', name: 'product-detail.jpg', url: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?w=400&h=400&fit=crop', type: 'image', size: '1.2 MB', dimensions: '800×800', tags: ['product'], uploadedAt: '1 week ago', usedIn: 2 },
  { id: '6', name: 'lifestyle-shot.jpg', url: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?w=400&h=400&fit=crop', type: 'image', size: '2.8 MB', dimensions: '1440×960', tags: ['lifestyle', 'brand'], uploadedAt: '2 weeks ago', usedIn: 4 },
  { id: '7', name: 'behind-scenes.jpg', url: 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?w=400&h=400&fit=crop', type: 'image', size: '2.1 MB', dimensions: '1200×800', tags: ['bts', 'team'], uploadedAt: '2 weeks ago', usedIn: 1 },
  { id: '8', name: 'event-coverage.jpg', url: 'https://images.pexels.com/photos/1181271/pexels-photo-1181271.jpeg?w=400&h=400&fit=crop', type: 'image', size: '3.4 MB', dimensions: '1920×1280', tags: ['event'], uploadedAt: '3 weeks ago', usedIn: 0 },
  { id: '9', name: 'promo-video.mp4', url: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?w=400&h=400&fit=crop', type: 'video', size: '48 MB', dimensions: '1920×1080', tags: ['promo', 'video'], uploadedAt: '1 month ago', usedIn: 6 },
  { id: '10', name: 'testimonial.jpg', url: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?w=400&h=400&fit=crop', type: 'image', size: '890 KB', dimensions: '800×800', tags: ['testimonial', 'people'], uploadedAt: '1 month ago', usedIn: 2 },
  { id: '11', name: 'infographic.jpg', url: 'https://images.pexels.com/photos/590041/pexels-photo-590041.jpeg?w=400&h=400&fit=crop', type: 'image', size: '1.5 MB', dimensions: '1080×1920', tags: ['infographic', 'data'], uploadedAt: '1 month ago', usedIn: 3 },
  { id: '12', name: 'announcement.jpg', url: 'https://images.pexels.com/photos/3184431/pexels-photo-3184431.jpeg?w=400&h=400&fit=crop', type: 'image', size: '2.0 MB', dimensions: '1200×630', tags: ['announcement'], uploadedAt: '2 months ago', usedIn: 7 },
];

export default function MediaLibrary() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'image' | 'video'>('all');
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);

  const filtered = mockMedia.filter(item => {
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.tags.some(t => t.includes(search.toLowerCase()));
    const matchType = filterType === 'all' || item.type === filterType;
    return matchSearch && matchType;
  });

  function toggleSelect(id: string) {
    setSelectedItems(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  }

  const totalSize = mockMedia.reduce((acc, m) => acc + parseFloat(m.size), 0).toFixed(1);

  return (
    <div className="max-w-7xl mx-auto space-y-5">
      {/* Header stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Total Files', value: mockMedia.length, icon: Image },
          { label: 'Images', value: mockMedia.filter(m => m.type === 'image').length, icon: Image },
          { label: 'Videos', value: mockMedia.filter(m => m.type === 'video').length, icon: Video },
          { label: 'Storage Used', value: `${totalSize} MB`, icon: Upload },
        ].map(stat => (
          <div key={stat.label} className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-center gap-3">
            <div className="w-9 h-9 bg-teal-500/10 rounded-lg flex items-center justify-center">
              <stat.icon size={16} className="text-teal-400" />
            </div>
            <div>
              <p className="text-white font-bold">{stat.value}</p>
              <p className="text-slate-500 text-xs">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by name or tag..."
            className="w-full bg-slate-900 border border-slate-800 text-slate-300 pl-9 pr-4 py-2.5 rounded-lg text-sm focus:outline-none focus:border-teal-500 placeholder-slate-500"
          />
        </div>

        <div className="flex bg-slate-900 border border-slate-800 rounded-lg p-0.5">
          {(['all', 'image', 'video'] as const).map(t => (
            <button
              key={t}
              onClick={() => setFilterType(t)}
              className={`px-3 py-1.5 rounded-md text-sm font-medium capitalize transition ${
                filterType === t ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="flex bg-slate-900 border border-slate-800 rounded-lg p-0.5">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-1.5 rounded-md transition ${viewMode === 'grid' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white'}`}
          >
            <Grid size={16} />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-1.5 rounded-md transition ${viewMode === 'list' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white'}`}
          >
            <List size={16} />
          </button>
        </div>

        {selectedItems.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-slate-400 text-sm">{selectedItems.length} selected</span>
            <button className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm px-3 py-1.5 rounded-lg hover:bg-red-500/20 transition flex items-center gap-1">
              <Trash2 size={14} /> Delete
            </button>
            <button
              onClick={() => setSelectedItems([])}
              className="text-slate-500 hover:text-slate-300 transition"
            >
              <X size={16} />
            </button>
          </div>
        )}

        <label
          className="bg-teal-500 hover:bg-teal-400 text-white text-sm font-semibold px-4 py-2 rounded-lg flex items-center gap-2 cursor-pointer transition ml-auto"
        >
          <Upload size={14} /> Upload
          <input type="file" multiple className="hidden" accept="image/*,video/*" />
        </label>
      </div>

      {/* Drop zone */}
      <div
        onDragOver={e => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={e => { e.preventDefault(); setDragOver(false); }}
        className={`border-2 border-dashed rounded-xl py-5 text-center transition-colors ${
          dragOver ? 'border-teal-500 bg-teal-500/5' : 'border-slate-800 hover:border-slate-700'
        }`}
      >
        <Upload size={20} className="text-slate-600 mx-auto mb-2" />
        <p className="text-slate-500 text-sm">Drag and drop files here to upload</p>
      </div>

      {/* Grid / List view */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {filtered.map(item => {
            const selected = selectedItems.includes(item.id);
            return (
              <div
                key={item.id}
                onMouseEnter={() => setHoveredItem(item.id)}
                onMouseLeave={() => { setHoveredItem(null); setActiveMenu(null); }}
                className={`group relative rounded-xl overflow-hidden border transition-all cursor-pointer ${
                  selected ? 'border-teal-500 ring-1 ring-teal-500/50' : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="aspect-square bg-slate-800 relative">
                  <img
                    src={item.url}
                    alt={item.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  {item.type === 'video' && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                      <Video size={20} className="text-white" />
                    </div>
                  )}

                  {/* Overlay on hover */}
                  {hoveredItem === item.id && (
                    <div className="absolute inset-0 bg-black/50 flex flex-col justify-between p-2">
                      <div className="flex justify-between">
                        <button
                          onClick={() => toggleSelect(item.id)}
                          className={`w-5 h-5 rounded border-2 flex items-center justify-center transition ${
                            selected ? 'bg-teal-500 border-teal-500' : 'border-white/70 bg-black/30'
                          }`}
                        >
                          {selected && <Check size={10} className="text-white" />}
                        </button>
                        <button
                          onClick={() => setActiveMenu(activeMenu === item.id ? null : item.id)}
                          className="w-6 h-6 bg-black/50 rounded flex items-center justify-center text-white"
                        >
                          <MoreHorizontal size={14} />
                        </button>
                      </div>
                      {activeMenu === item.id && (
                        <div className="absolute top-8 right-2 bg-slate-800 border border-slate-700 rounded-lg py-1 z-10 min-w-[130px]">
                          {[
                            { icon: Copy, label: 'Copy URL' },
                            { icon: Download, label: 'Download' },
                            { icon: Tag, label: 'Edit Tags' },
                            { icon: Trash2, label: 'Delete', danger: true },
                          ].map(action => (
                            <button
                              key={action.label}
                              className={`w-full flex items-center gap-2 px-3 py-2 text-xs hover:bg-slate-700 transition ${
                                action.danger ? 'text-red-400' : 'text-slate-300'
                              }`}
                            >
                              <action.icon size={12} />
                              {action.label}
                            </button>
                          ))}
                        </div>
                      )}
                      {item.usedIn > 0 && (
                        <span className="self-end bg-teal-500/90 text-white text-xs px-1.5 py-0.5 rounded">
                          Used in {item.usedIn}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div className="p-2 bg-slate-900">
                  <p className="text-slate-300 text-xs font-medium truncate">{item.name}</p>
                  <p className="text-slate-600 text-xs">{item.size}</p>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-800">
                <th className="text-left p-4 text-slate-500 font-medium">File</th>
                <th className="text-left p-4 text-slate-500 font-medium">Type</th>
                <th className="text-left p-4 text-slate-500 font-medium">Size</th>
                <th className="text-left p-4 text-slate-500 font-medium">Dimensions</th>
                <th className="text-left p-4 text-slate-500 font-medium">Tags</th>
                <th className="text-left p-4 text-slate-500 font-medium">Uploaded</th>
                <th className="text-left p-4 text-slate-500 font-medium">Used In</th>
                <th className="p-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filtered.map(item => (
                <tr key={item.id} className="hover:bg-slate-800/30 transition">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img src={item.url} alt={item.name} className="w-10 h-10 rounded-lg object-cover bg-slate-700" />
                      <span className="text-slate-200 font-medium">{item.name}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`flex items-center gap-1 text-xs ${item.type === 'image' ? 'text-teal-400' : 'text-amber-400'}`}>
                      {item.type === 'image' ? <Image size={12} /> : <Video size={12} />}
                      {item.type}
                    </span>
                  </td>
                  <td className="p-4 text-slate-400">{item.size}</td>
                  <td className="p-4 text-slate-400">{item.dimensions}</td>
                  <td className="p-4">
                    <div className="flex gap-1 flex-wrap">
                      {item.tags.map(tag => (
                        <span key={tag} className="bg-slate-800 text-slate-400 text-xs px-2 py-0.5 rounded-full">{tag}</span>
                      ))}
                    </div>
                  </td>
                  <td className="p-4 text-slate-400 text-xs">{item.uploadedAt}</td>
                  <td className="p-4">
                    {item.usedIn > 0 ? (
                      <span className="text-teal-400 text-xs">{item.usedIn} posts</span>
                    ) : (
                      <span className="text-slate-600 text-xs">Unused</span>
                    )}
                  </td>
                  <td className="p-4">
                    <button className="text-slate-500 hover:text-slate-300 transition">
                      <MoreHorizontal size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
