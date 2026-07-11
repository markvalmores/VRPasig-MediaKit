import React, { useState, useEffect, useRef } from 'react';
import {
  Monitor,
  Gamepad,
  Smartphone,
  Tv,
  Wifi,
  Sparkles,
  Search,
  Send,
  ThumbsUp,
  MessageSquare,
  ChevronRight,
  Clock,
  Ticket,
  User,
  Phone,
  Database,
  ArrowRight,
  ExternalLink,
  ShieldAlert,
  Terminal,
  Activity,
  Plus,
  Compass,
  TrendingUp,
  Cpu,
  Trash2,
  RefreshCw,
} from 'lucide-react';
import { ViewportProfile, LoungeHotspot, CommunityPost, SupportChannel, SupportMessage, BookingTicket } from '../types';
import { motion, AnimatePresence } from 'motion/react';

const VIEWPORTS: ViewportProfile[] = [
  {
    id: 'responsive',
    name: 'Modern Desktop/Mobile',
    resolution: 'Full Responsive',
    aspectRatio: 'Auto Fluid',
    browser: 'Chrome / Safari / Edge',
    notes: 'Default web configuration. Supports high-fidelity responsive assets.',
    category: 'Standard',
  },
  {
    id: 'switch',
    name: 'Nintendo Switch Bezel',
    resolution: '1280 x 720 (720p)',
    aspectRatio: '16:9 Landscape',
    browser: 'NetFront Browser NX',
    notes: 'Simulates dual joy-con handheld console browser. Standard DNS navigation.',
    category: 'Console',
  },
  {
    id: 'ps5',
    name: 'PlayStation 5 Portal',
    resolution: '3840 x 2160 (4K)',
    aspectRatio: '16:9 Cinema',
    browser: 'WebKit (Modern Engine)',
    notes: 'Simulates native console media overlay dashboard with controller guides.',
    category: 'Console',
  },
  {
    id: 'crt',
    name: 'Retro CRT TV Monitor',
    resolution: '640 x 480 (480i CRT)',
    aspectRatio: '4:3 Classic',
    browser: 'Linux Netscape 4.0',
    notes: 'Applies interlace scanline graphics filters & high-contrast retro styling.',
    category: 'Retro',
  },
];

const LOUNGE_HOTSPOTS: LoungeHotspot[] = [
  {
    id: 'quest3',
    name: 'Standard VR Cabin',
    x: 22,
    y: 35,
    description: 'Standalone Meta Quest 3 experience. Complete room-scale safety boundary with custom rubber mats.',
    hardware: 'Meta Quest 3 + Elite Strap // Dedicated Wi-Fi 6 Router',
    capacity: '1 Player Active (Plus 2 Spectators)',
  },
  {
    id: 'ps5_gt7',
    name: 'Pro Console Rig (PS5)',
    x: 75,
    y: 40,
    description: 'High-end motion and direct drive racing setup running Gran Turismo 7 in ultra-low latency.',
    hardware: 'Sony PlayStation 5 + Fanatec DD Pro Wheel + Bucket Seat Rig',
    capacity: '1 Active Racer',
  },
  {
    id: 'retro_lounge',
    name: 'Kapitolyo Retro Corner',
    x: 48,
    y: 68,
    description: 'Nostalgic sanctuary with classic CRT televisions and authentic legacy gaming consoles.',
    hardware: 'Original Sony Trinitron CRTs + RetroTINK 5X Scalers + PS1/PS2/N64',
    capacity: '4 Friends Cozy Co-op',
  },
];

const INITIAL_POSTS: CommunityPost[] = [
  {
    id: 'post-1',
    title: 'Tips for low jitter on Quest 3 Link at VR Pasig?',
    category: 'Troubleshooting',
    author: 'CyberRider_99',
    content: 'For everyone bringing their own laptops to test, use the 5GHz SSID "Zero_Zone_HiSpeed" instead of the standard public one. The ping went down from 15ms to 2ms flat! Best VR lounge in Manila hands down.',
    upvotes: 42,
    timestamp: '2 hours ago',
    reactions: { '🔥': 8, '💡': 12, '🎮': 5 },
    comments: [
      { id: 'c1', author: 'ZeroZone_Staff', text: 'Spot on! We keep the HiSpeed band throttled ONLY for active VR streams.', timestamp: '1 hour ago' },
    ],
  },
  {
    id: 'post-2',
    title: 'Saturdays co-op Beat Saber squad?',
    category: 'Co-op Meetups',
    author: 'SaberMester_PH',
    content: 'Booking the VIP Group space this Saturday around 3:00 PM. Looking for 3 other players to split the hourly GCash rate. Hit me up if you want to join!',
    upvotes: 18,
    timestamp: '5 hours ago',
    reactions: { '🎮': 14, '🙌': 6 },
    comments: [],
  },
];

const SUPPORT_CHANNELS: SupportChannel[] = [
  {
    id: 'angelica',
    name: 'Angelica Support',
    role: 'GCash Receipts Representative',
    avatar: 'A',
    status: 'online',
    initialGreeting: 'Hey! Send over your 13-digit GCash receipt number and I will verify your booking slot immediately.',
  },
  {
    id: 'zero_bot',
    name: 'Zero Zone AI Assistant',
    role: 'Automated 1 Gbps Core Assistant',
    avatar: '🤖',
    status: 'online',
    initialGreeting: 'Welcome to Zero Zone Kapitolyo. Ask me anything about pricing, coordinates, game lists, or Wi-Fi!',
  },
];

export default function ConsoleSandbox() {
  const [activeProfile, setActiveProfile] = useState<ViewportProfile>(VIEWPORTS[0]);
  const [activeTab, setActiveTab] = useState<'tour' | 'speed' | 'forum' | 'booking' | 'chat'>('tour');

  // Hotspot states
  const [selectedHotspot, setSelectedHotspot] = useState<LoungeHotspot | null>(LOUNGE_HOTSPOTS[0]);

  // Speedtest states
  const [speedTestRunning, setSpeedTestRunning] = useState(false);
  const [speedProgress, setSpeedProgress] = useState(0);
  const [speedtestComplete, setSpeedtestComplete] = useState(false);
  const [speedResult, setSpeedResult] = useState({ ping: 12, jitter: 1.5, download: 0, upload: 0 });

  // Community Forum states
  const [posts, setPosts] = useState<CommunityPost[]>(INITIAL_POSTS);
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostCategory, setNewPostCategory] = useState('Discussion');
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});

  // Booking states
  const [bookingExperience, setBookingExperience] = useState('Standard Room VR Cabin (Quest 3)');
  const [bookingName, setBookingName] = useState('');
  const [bookingPhone, setBookingPhone] = useState('');
  const [bookingDate, setBookingDate] = useState('2026-07-11');
  const [bookingDuration, setBookingDuration] = useState('1 Hour');
  const [gcashRef, setGcashRef] = useState('');
  const [isBookingSubmitting, setIsBookingSubmitting] = useState(false);
  const [bookingTicket, setBookingTicket] = useState<BookingTicket | null>(null);
  const [activeTickets, setActiveTickets] = useState<BookingTicket[]>([]);

  // Support Messenger states
  const [activeChannel, setActiveChannel] = useState<SupportChannel>(SUPPORT_CHANNELS[0]);
  const [messages, setMessages] = useState<Record<string, SupportMessage[]>>({
    angelica: [
      { id: '1', sender: 'agent', text: SUPPORT_CHANNELS[0].initialGreeting, timestamp: 'Just now' },
    ],
    zero_bot: [
      { id: '1', sender: 'agent', text: SUPPORT_CHANNELS[1].initialGreeting, timestamp: 'Just now' },
    ],
  });
  const [chatInput, setChatInput] = useState('');

  // Self healing & caching state
  const [logs, setLogs] = useState<string[]>(['Core state engines loaded successfully.', 'Connected to vercel.app server node.']);
  const logTerminalRef = useRef<HTMLDivElement | null>(null);

  // Auto scroll logs
  useEffect(() => {
    if (logTerminalRef.current) {
      logTerminalRef.current.scrollTop = logTerminalRef.current.scrollHeight;
    }
  }, [logs]);

  // Trigger diagnostic speed test
  const handleRunSpeedtest = () => {
    setSpeedTestRunning(true);
    setSpeedtestComplete(false);
    setSpeedProgress(0);
    setLogs((prev) => [...prev, 'Starting 1 Gbps broadband handshake diagnostic...', 'Pinging node: Vegas / Pasig Dual-Route...']);

    let progress = 0;
    const interval = setInterval(() => {
      progress += 5;
      setSpeedProgress(progress);
      
      const randD = Math.min(1000, Math.round(750 + Math.random() * 250));
      const randU = Math.min(1000, Math.round(700 + Math.random() * 300));
      setSpeedResult({
        ping: Math.round(2 + Math.random() * 3),
        jitter: parseFloat((0.2 + Math.random() * 0.4).toFixed(2)),
        download: randD,
        upload: randU,
      });

      if (progress === 30) {
        setLogs((prev) => [...prev, 'Establishing socket channel tunnels...']);
      } else if (progress === 60) {
        setLogs((prev) => [...prev, 'Testing peak fiber download bandwidth burst...']);
      } else if (progress === 85) {
        setLogs((prev) => [...prev, 'Verifying upload packets and cloud synchronization...']);
      }

      if (progress >= 100) {
        clearInterval(interval);
        setSpeedTestRunning(false);
        setSpeedtestComplete(true);
        setLogs((prev) => [...prev, `Diagnostic Success! Download: ${randD} Mbps, Upload: ${randU} Mbps.`]);
      }
    }, 120);
  };

  // Add post to community
  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostTitle || !newPostContent) return;

    const newPost: CommunityPost = {
      id: `post-${Date.now()}`,
      title: newPostTitle,
      category: newPostCategory,
      author: 'MediaKitPartner_HQ',
      content: newPostContent,
      upvotes: 1,
      timestamp: 'Just now',
      reactions: { '🎮': 1 },
      comments: [],
    };

    setPosts([newPost, ...posts]);
    setNewPostTitle('');
    setNewPostContent('');
    setLogs((prev) => [...prev, `Published community post: "${newPost.title}"`]);
  };

  // Handle post voting
  const handleVote = (id: string, dir: 'up' | 'down') => {
    setPosts(posts.map(p => {
      if (p.id === id) {
        let voteDiff = 0;
        if (p.userVoted === dir) {
          // undo vote
          voteDiff = dir === 'up' ? -1 : 1;
          return { ...p, upvotes: p.upvotes + voteDiff, userVoted: undefined };
        } else {
          // vote or change vote
          if (p.userVoted) {
            voteDiff = dir === 'up' ? 2 : -2;
          } else {
            voteDiff = dir === 'up' ? 1 : -1;
          }
          return { ...p, upvotes: p.upvotes + voteDiff, userVoted: dir };
        }
      }
      return p;
    }));
  };

  // Add comment to post
  const handleAddComment = (postId: string) => {
    const text = commentInputs[postId];
    if (!text) return;

    setPosts(posts.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          comments: [
            ...p.comments,
            {
              id: `c-${Date.now()}`,
              author: 'MediaKit_Guest',
              text,
              timestamp: 'Just now',
            },
          ],
        };
      }
      return p;
    }));

    setCommentInputs({ ...commentInputs, [postId]: '' });
  };

  // Handle post reaction emoji click
  const handleReaction = (postId: string, emoji: string) => {
    setPosts(posts.map(p => {
      if (p.id === postId) {
        const currentCount = p.reactions[emoji] || 0;
        return {
          ...p,
          reactions: {
            ...p.reactions,
            [emoji]: currentCount + 1,
          },
        };
      }
      return p;
    }));
  };

  // Create booking ticket
  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingName || !bookingPhone || !gcashRef) return;

    setIsBookingSubmitting(true);
    setLogs((prev) => [...prev, 'Connecting to GCash payment secure vault...', 'Submitting reservation ticket to VR Pasig queue...']);

    setTimeout(() => {
      const price = bookingDuration === '1 Hour' ? 150 : bookingDuration === '2 Hours' ? 280 : 400;
      const ticket: BookingTicket = {
        ticketId: `VRP-${Math.floor(100000 + Math.random() * 900000)}`,
        experienceName: bookingExperience,
        fullName: bookingName,
        mobileNumber: bookingPhone,
        date: bookingDate,
        duration: bookingDuration,
        gcashRef,
        price,
        timestamp: 'Just now',
        status: 'pending',
      };

      setBookingTicket(ticket);
      setActiveTickets([ticket, ...activeTickets]);
      setIsBookingSubmitting(false);
      setLogs((prev) => [...prev, `Ticket generated successfully: ID ${ticket.ticketId}. Ready for receipt submittal!`]);
    }, 1500);
  };

  // Simulate chat messengers replies
  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const channelId = activeChannel.id;
    const userMsg: SupportMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: chatInput,
      timestamp: 'Just now',
    };

    setMessages((prev) => ({
      ...prev,
      [channelId]: [...(prev[channelId] || []), userMsg],
    }));

    setChatInput('');
    setLogs((prev) => [...prev, `Messenger outbound message: "${userMsg.text.slice(0, 20)}..."`]);

    // Bot reply trigger
    setTimeout(() => {
      let responseText = "Got your request. Please send a screenshot of your GCash receipt so our representative Angelica can verify it!";
      
      if (channelId === 'zero_bot') {
        const lower = userMsg.text.toLowerCase();
        if (lower.includes('wifi') || lower.includes('speed') || lower.includes('internet')) {
          responseText = 'We run a dual-route symmetrical 1 GBPS pure fiber connection at Kapitolyo. Speed is buffer-boosted for live streaming.';
        } else if (lower.includes('price') || lower.includes('rate') || lower.includes('pay') || lower.includes('cost')) {
          responseText = 'Our standard rates: Standard Cabin VR (Quest 3) is ₱150/hr, Pro PS5 Racing Rig is ₱150/hr, and VIP Group Lounge is ₱400/hr.';
        } else if (lower.includes('address') || lower.includes('locate') || lower.includes('where')) {
          responseText = 'We are located at 30-A San Lorenzo Street, Kapitolyo, Pasig City. Very close to Pioneer area!';
        } else {
          responseText = 'I am the automated Kapitolyo Core Bot! Feel free to ask about our setups (Oculus Quest 3, PS5 Fanatec DD, Retro CRTs) or rates!';
        }
      }

      const replyMsg: SupportMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'agent',
        text: responseText,
        timestamp: 'Just now',
      };

      setMessages((prev) => ({
        ...prev,
        [channelId]: [...(prev[channelId] || []), replyMsg],
      }));
    }, 1000);
  };

  // Clear states
  const handleClearCache = () => {
    setPosts(INITIAL_POSTS);
    setBookingName('');
    setBookingPhone('');
    setGcashRef('');
    setBookingTicket(null);
    setActiveTickets([]);
    setMessages({
      angelica: [{ id: '1', sender: 'agent', text: SUPPORT_CHANNELS[0].initialGreeting, timestamp: 'Just now' }],
      zero_bot: [{ id: '1', sender: 'agent', text: SUPPORT_CHANNELS[1].initialGreeting, timestamp: 'Just now' }],
    });
    setLogs((prev) => [...prev, 'Client local cache flushed successfully.', 'Restored backup seed data.']);
  };

  return (
    <div className="space-y-6">
      {/* Viewport Selectors Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-none p-6 space-y-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
          <div className="space-y-1">
            <h2 className="text-sm font-display font-black tracking-wider uppercase text-slate-300 flex items-center gap-1.5">
              <Gamepad className="w-4.5 h-4.5 text-sky-500" />
              <span>Console Viewports & App Emulator Sandbox</span>
            </h2>
            <p className="text-xs text-slate-400 leading-normal">
              Toggle customized emulator overlays to see how the VR PASIG web application layout dynamically adapts across client devices.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {VIEWPORTS.map((profile) => (
              <button
                key={profile.id}
                onClick={() => {
                  setActiveProfile(profile);
                  setLogs((prev) => [...prev, `Loaded emulated console profile: ${profile.name}`]);
                }}
                className={`px-3 py-1.5 rounded-none text-[10px] font-mono font-bold border transition-all cursor-pointer uppercase ${activeProfile.id === profile.id ? 'bg-sky-500 border-sky-500 text-black shadow-md' : 'bg-slate-950 border-slate-850 text-slate-400 hover:text-slate-200'}`}
              >
                {profile.name}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Profile Spec Bar */}
        <div className="bg-slate-950 border border-slate-800 rounded-none p-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div>
            <p className="text-[8px] font-mono text-slate-500 uppercase tracking-widest font-bold">Resolution Profile</p>
            <p className="font-semibold text-slate-300 mt-0.5 uppercase">{activeProfile.resolution}</p>
          </div>
          <div>
            <p className="text-[8px] font-mono text-slate-500 uppercase tracking-widest font-bold">Aspect Ratio</p>
            <p className="font-semibold text-slate-300 mt-0.5 uppercase">{activeProfile.aspectRatio}</p>
          </div>
          <div>
            <p className="text-[8px] font-mono text-slate-500 uppercase tracking-widest font-bold">Browser Kernel</p>
            <p className="font-semibold text-slate-300 mt-0.5 truncate uppercase">{activeProfile.browser}</p>
          </div>
          <div>
            <p className="text-[8px] font-mono text-slate-500 uppercase tracking-widest font-bold">System Notes</p>
            <p className="font-semibold text-slate-300 mt-0.5 truncate uppercase" title={activeProfile.notes}>{activeProfile.notes}</p>
          </div>
        </div>
      </div>

      {/* RENDER VIEWPORTS WITH INTERACTIVE MOCK APP */}
      <div className="relative w-full max-w-7xl mx-auto flex flex-col items-center">
        {/* BEZEL CONSOLE INTERFACE CONTAINER */}
        <div
          className={`w-full transition-all duration-300 ${
            activeProfile.id === 'switch'
              ? 'border-[14px] border-slate-800 rounded-none bg-slate-950 flex flex-col md:flex-row relative overflow-hidden shadow-2xl p-0.5'
              : activeProfile.id === 'crt'
              ? 'border-[20px] border-slate-800 rounded-none bg-slate-950 relative overflow-hidden shadow-2xl'
              : activeProfile.id === 'ps5'
              ? 'border-[10px] border-slate-100 rounded-none bg-slate-950 relative overflow-hidden shadow-2xl'
              : 'w-full'
          }`}
        >
          {/* Joy-Cons for Switch view */}
          {activeProfile.id === 'switch' && (
            <>
              {/* Left Blue Joy-con */}
              <div className="md:w-14 bg-sky-500 min-h-[50px] md:min-h-0 flex md:flex-col items-center justify-between p-3 shrink-0 text-slate-950 font-black relative rounded-none">
                <span className="text-[9px] font-mono block rotate-0 md:-rotate-90 origin-center font-bold">JOY-CON L</span>
                <div className="flex md:flex-col gap-2">
                  <div className="w-5 h-5 rounded-none bg-slate-900 border-2 border-slate-950 flex items-center justify-center font-bold text-[8px] text-white">▲</div>
                  <div className="w-5 h-5 rounded-none bg-slate-900 border-2 border-slate-950 flex items-center justify-center font-bold text-[8px] text-white">▼</div>
                </div>
                <div className="w-6 h-6 rounded-none bg-slate-900 border-2 border-slate-950 mt-1" />
              </div>
            </>
          )}

          {/* Core Embedded App Simulator Viewport */}
          <div
            className={`flex-1 bg-slate-950 text-slate-100 flex flex-col relative ${
              activeProfile.id === 'switch'
                ? 'min-h-[500px] max-h-[600px] overflow-y-auto'
                : activeProfile.id === 'crt'
                ? 'min-h-[520px] max-h-[580px] overflow-y-auto font-mono'
                : 'min-h-[600px]'
            }`}
            style={{
              filter: activeProfile.id === 'crt' ? 'contrast(1.1) brightness(0.9) grayscale(0.1)' : 'none',
            }}
          >
            {/* CRT TV Filter Overlays */}
            {activeProfile.id === 'crt' && (
              <>
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-slate-950/15 to-transparent z-40" />
                <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] z-40" />
              </>
            )}

            {/* Simulated Live Top Banner */}
            <div className="bg-slate-900 border-b border-slate-800 px-4 py-3 flex flex-col sm:flex-row justify-between items-center gap-2">
              <div className="flex items-center gap-2">
                <div className="h-7 w-7 rounded-none bg-sky-500 flex items-center justify-center shadow-lg">
                  <span className="text-slate-950 font-black text-xs">V</span>
                </div>
                <div>
                  <h4 className="text-xs font-display font-black text-white tracking-widest uppercase">VR PASIG ZERO ZONE</h4>
                  <p className="text-[8px] text-slate-400 font-mono">30-A San Lorenzo Street, Kapitolyo, Pasig</p>
                </div>
              </div>

              {/* Connected Active Wi-Fi indicator */}
              <div className="flex items-center gap-2">
                <span className="text-[8px] bg-sky-950 border border-sky-800/40 px-2 py-0.5 rounded-none text-sky-400 font-mono font-bold animate-pulse">
                  1 GBPS WI-FI ACTIVE
                </span>
                <span className="h-1.5 w-1.5 rounded-none bg-emerald-500 animate-pulse" />
              </div>
            </div>

            {/* Simulated Navigation Bar */}
            <div className="bg-slate-950 border-b border-slate-900 py-1.5 px-3 overflow-x-auto no-scrollbar flex gap-1 bg-slate-950/40">
              {[
                { id: 'tour', label: 'Virtual Tour', icon: Compass },
                { id: 'speed', label: 'Speed Diagnostic', icon: Wifi },
                { id: 'forum', label: 'Community Hub', icon: MessageSquare },
                { id: 'booking', label: 'Schedule Slot // Receipt', icon: Ticket },
                { id: 'chat', label: 'Messenger Support', icon: Send },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`px-3 py-1.5 rounded-none text-[10px] font-mono font-bold cursor-pointer shrink-0 flex items-center gap-1.5 transition-all uppercase ${isActive ? 'bg-sky-500 text-black' : 'bg-transparent border border-transparent text-slate-400 hover:text-slate-200'}`}
                  >
                    <Icon className="w-3 h-3" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* MAIN EMULATED PAGE RENDER */}
            <div className="flex-1 p-4 md:p-5">
              {activeTab === 'tour' && (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <span className="text-[8px] font-mono text-sky-500 uppercase tracking-widest font-black">Interactive Virtual Tour</span>
                    <h3 className="text-sm font-bold text-slate-200 uppercase">Inspect VR PASIG Lounge Hotspots</h3>
                    <p className="text-[10px] text-slate-400">Click highlighted coordinate node sensors to inspect the active lounge equipment and layouts.</p>
                  </div>

                  {/* Virtual Graphic Map Stage */}
                  <div className="relative aspect-video rounded-none overflow-hidden bg-slate-950 border border-slate-800 select-none">
                    {/* Simulated Background Room Map Vector Grid */}
                    <div className="absolute inset-0 bg-slate-900/60 flex items-center justify-center">
                      <div className="absolute inset-0 bg-[linear-gradient(#38bdf8_1px,transparent_1px),linear-gradient(90deg,#38bdf8_1px,transparent_1px)] bg-[length:24px_24px] opacity-10" />
                      <div className="text-center space-y-2 z-10">
                        <Monitor className="w-10 h-10 text-slate-700 mx-auto" />
                        <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest font-bold">KAPITOLYO VR DOME MAP</span>
                      </div>
                    </div>

                    {/* Interactive Hotspot Nodes */}
                    {LOUNGE_HOTSPOTS.map((spot) => (
                      <button
                        key={spot.id}
                        onClick={() => setSelectedHotspot(spot)}
                        style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                        className="absolute -translate-x-1/2 -translate-y-1/2 p-2 rounded-none cursor-pointer z-20 group"
                      >
                        <span className="absolute w-8 h-8 rounded-none bg-sky-500/30 animate-ping -ml-2 -mt-2" />
                        <span className={`absolute w-4 h-4 rounded-none border border-white transition-transform ${selectedHotspot?.id === spot.id ? 'bg-sky-450 scale-125' : 'bg-slate-900 group-hover:bg-sky-500'}`} />
                        <span className="absolute left-6 top-1/2 -translate-y-1/2 bg-slate-950 border border-slate-800 text-slate-200 text-[8px] px-2 py-0.5 rounded-none shadow-lg whitespace-nowrap hidden group-hover:block font-mono font-bold uppercase">
                          {spot.name}
                        </span>
                      </button>
                    ))}

                    <div className="absolute bottom-3 left-3 bg-slate-950/80 border border-slate-800 rounded-none px-2 py-0.5 text-[8px] text-emerald-450 font-mono uppercase font-bold">
                      ● LIVE DOME STATUS
                    </div>
                  </div>

                  {/* Selected Hotspot Details card */}
                  {selectedHotspot && (
                    <div className="bg-slate-900 border border-slate-800 rounded-none p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="sm:col-span-2 space-y-1">
                        <span className="text-[8px] font-mono text-sky-500 uppercase tracking-wider font-bold">ZONE HARDWARE SPECIFICATION</span>
                        <h4 className="text-xs font-bold text-slate-100 uppercase">{selectedHotspot.name}</h4>
                        <p className="text-[10px] text-slate-400 leading-relaxed">{selectedHotspot.description}</p>
                      </div>
                      <div className="border-t sm:border-t-0 sm:border-l border-slate-800 pt-2 sm:pt-0 sm:pl-3 space-y-2 text-[10px]">
                        <div>
                          <span className="text-[8px] font-mono text-slate-500 block uppercase font-bold">HARDWARE SETUP</span>
                          <span className="font-semibold text-slate-300 uppercase">{selectedHotspot.hardware}</span>
                        </div>
                        <div>
                          <span className="text-[8px] font-mono text-slate-500 block uppercase font-bold">CAPACITY LIMIT</span>
                          <span className="font-semibold text-slate-300 uppercase">{selectedHotspot.capacity}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'speed' && (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <span className="text-[8px] font-mono text-sky-500 uppercase tracking-widest font-black">Symmetrical Broadband Diagnosis</span>
                    <h3 className="text-sm font-bold text-slate-200 uppercase">Lounge Latency Analyzer</h3>
                    <p className="text-[10px] text-slate-400">Trigger a diagnostic performance sweep to verify active bandwidth speeds at our Kapitolyo facility.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {/* Diagnostic Dials Block */}
                    <div className="sm:col-span-2 bg-slate-900 border border-slate-800 rounded-none p-5 flex flex-col items-center justify-center relative overflow-hidden h-52">
                      <AnimatePresence mode="wait">
                        {speedTestRunning ? (
                          <div className="text-center space-y-3 z-10">
                            {/* Spinning dial graphics */}
                            <div className="w-24 h-24 rounded-none border-4 border-dashed border-sky-500 animate-spin flex items-center justify-center mx-auto">
                              <Wifi className="w-8 h-8 text-sky-400" />
                            </div>
                            <div className="space-y-1.5">
                              <span className="text-[9px] font-mono text-slate-400 block uppercase font-bold">DIAGNOSTIC RUNNING: {speedProgress}%</span>
                              <div className="w-28 bg-slate-950 h-1.5 rounded-none overflow-hidden mx-auto">
                                <div className="bg-sky-500 h-1.5 transition-all" style={{ width: `${speedProgress}%` }} />
                              </div>
                            </div>
                          </div>
                        ) : speedtestComplete ? (
                          <div className="text-center space-y-2 z-10">
                            <span className="text-[9px] font-mono text-emerald-400 uppercase tracking-widest font-black block">● SWEEP COMPLETE</span>
                            <h2 className="text-4xl font-black text-white tracking-tight">{speedResult.download} <span className="text-xs text-slate-400 font-mono">MBPS</span></h2>
                            <p className="text-[9px] text-slate-500 font-mono uppercase font-bold">SYMMETRICAL PURE FIBER BANDWIDTH</p>
                            <button
                              onClick={handleRunSpeedtest}
                              className="px-3 py-1.5 bg-slate-850 hover:bg-slate-800 text-[10px] font-mono rounded-none cursor-pointer text-slate-350 transition-all uppercase font-bold border border-slate-800"
                            >
                              Run Diagnostic Again
                            </button>
                          </div>
                        ) : (
                          <div className="text-center space-y-4 z-10">
                            <Wifi className="w-12 h-12 text-slate-600 mx-auto" />
                            <button
                              onClick={handleRunSpeedtest}
                              className="px-6 py-3 bg-sky-500 text-slate-950 font-black rounded-none text-xs uppercase tracking-wider cursor-pointer shadow-lg hover:bg-sky-400"
                            >
                              Start Handshake test
                            </button>
                            <p className="text-[9px] text-slate-500 font-mono uppercase font-bold">PINGS PASIG AND VEGAS ROUTE SERVERS</p>
                          </div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Result Stats Metrics */}
                    <div className="space-y-2">
                      <div className="bg-slate-900 border border-slate-800 rounded-none p-3.5 flex justify-between items-center text-xs">
                        <div>
                          <span className="text-[8px] font-mono text-slate-500 block uppercase font-bold">PING LATENCY</span>
                          <span className="font-mono font-bold text-sky-400">{speedtestComplete ? `${speedResult.ping} ms` : '--'}</span>
                        </div>
                        <Activity className="w-4 h-4 text-sky-550" />
                      </div>

                      <div className="bg-slate-900 border border-slate-800 rounded-none p-3.5 flex justify-between items-center text-xs">
                        <div>
                          <span className="text-[8px] font-mono text-slate-500 block uppercase font-bold">JITTER RATE</span>
                          <span className="font-mono font-bold text-sky-400">{speedtestComplete ? `${speedResult.jitter} ms` : '--'}</span>
                        </div>
                        <Activity className="w-4 h-4 text-sky-550" />
                      </div>

                      <div className="bg-slate-900 border border-slate-800 rounded-none p-3.5 flex justify-between items-center text-xs">
                        <div>
                          <span className="text-[8px] font-mono text-slate-500 block uppercase font-bold">UPLOAD PEAK</span>
                          <span className="font-mono font-bold text-emerald-400">{speedtestComplete ? `${speedResult.upload} Mbps` : '--'}</span>
                        </div>
                        <Activity className="w-4 h-4 text-emerald-500" />
                      </div>
                    </div>
                  </div>

                  {/* Diagnostic Certificate banner */}
                  {speedtestComplete && (
                    <div className="bg-emerald-950/20 border border-emerald-500/40 p-3.5 rounded-none text-[10px] text-emerald-400 flex items-start gap-2.5">
                      <Sparkles className="w-4 h-4 shrink-0 mt-0.5 text-emerald-450" />
                      <div>
                        <p className="font-bold font-mono uppercase">DEVICE CERTIFIED FOR HIGH-SPEED CLOUD VR</p>
                        <p className="text-slate-400 leading-relaxed mt-0.5">
                          Diagnostics certify that this connection holds stable stream buffer room. Zero latency frame drops guaranteed on Quest 3 or PS5 systems.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'forum' && (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <span className="text-[8px] font-mono text-sky-500 uppercase tracking-widest font-black">VR Pasig Community Hub</span>
                    <h3 className="text-sm font-bold text-slate-200 uppercase">Zero Zone Forum Board</h3>
                    <p className="text-[10px] text-slate-400">Post tips, coordinate co-op schedules, and engage with other registered cyber café players.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
                    {/* Create Post Form */}
                    <form onSubmit={handleCreatePost} className="bg-slate-900 border border-slate-800 rounded-none p-4 space-y-3">
                      <h4 className="text-xs font-bold text-slate-200 uppercase pb-1.5 border-b border-slate-800">Publish Topic</h4>
                      <div>
                        <label className="text-[8px] font-mono text-slate-500 block uppercase mb-1 font-bold">Topic Title</label>
                        <input
                          type="text"
                          value={newPostTitle}
                          onChange={(e) => setNewPostTitle(e.target.value)}
                          placeholder="e.g. Rate for VIP lounge co-op?"
                          className="w-full bg-slate-950 border border-slate-800 rounded-none p-2 text-xs text-white focus:outline-none focus:border-sky-500"
                        />
                      </div>
                      <div>
                        <label className="text-[8px] font-mono text-slate-500 block uppercase mb-1 font-bold">Category</label>
                        <select
                          value={newPostCategory}
                          onChange={(e) => setNewPostCategory(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-none p-2 text-xs text-slate-350 focus:outline-none focus:border-sky-500"
                        >
                          <option>Discussion</option>
                          <option>Troubleshooting</option>
                          <option>Co-op Meetups</option>
                          <option>Hardware Review</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-[8px] font-mono text-slate-500 block uppercase mb-1 font-bold">Body Content</label>
                        <textarea
                          value={newPostContent}
                          onChange={(e) => setNewPostContent(e.target.value)}
                          placeholder="Share your experience or query..."
                          rows={3}
                          className="w-full bg-slate-950 border border-slate-800 rounded-none p-2 text-xs text-white focus:outline-none focus:border-sky-500 resize-none"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full py-2 bg-sky-500 hover:bg-sky-400 text-slate-950 font-black rounded-none text-[10px] uppercase tracking-wider cursor-pointer"
                      >
                        Publish to Board
                      </button>
                    </form>

                    {/* Posts List Column */}
                    <div className="md:col-span-2 space-y-3.5 max-h-[350px] overflow-y-auto pr-1">
                      {posts.map((post) => (
                        <div key={post.id} className="bg-slate-900 border border-slate-800 p-4 rounded-none space-y-3">
                          <div className="flex justify-between items-start gap-2">
                            <div className="space-y-1">
                              <div className="flex items-center gap-2 text-[9px] text-slate-450">
                                <span className="bg-slate-950 px-2 py-0.5 rounded-none text-sky-400 border border-slate-800 font-mono font-bold uppercase">{post.category}</span>
                                <span>• Posted by u/{post.author}</span>
                                <span>{post.timestamp}</span>
                              </div>
                              <h4 className="text-xs font-bold text-slate-100 uppercase">{post.title}</h4>
                              <p className="text-[10px] text-slate-350 leading-relaxed whitespace-pre-wrap">{post.content}</p>
                            </div>

                            {/* Upvote/Downvote container */}
                            <div className="flex flex-col items-center gap-1 bg-slate-950 border border-slate-800 rounded-none p-1 shrink-0">
                              <button
                                onClick={() => handleVote(post.id, 'up')}
                                className={`p-1 hover:bg-slate-800 rounded-none transition-all cursor-pointer ${post.userVoted === 'up' ? 'text-sky-500 font-bold' : 'text-slate-500'}`}
                              >
                                ▲
                              </button>
                              <span className="text-[10px] font-mono font-bold text-slate-300">{post.upvotes}</span>
                              <button
                                onClick={() => handleVote(post.id, 'down')}
                                className={`p-1 hover:bg-slate-800 rounded-none transition-all cursor-pointer ${post.userVoted === 'down' ? 'text-rose-400 font-bold' : 'text-slate-500'}`}
                              >
                                ▼
                              </button>
                            </div>
                          </div>

                          {/* Post Reaction Emojis Row */}
                          <div className="flex items-center gap-1.5 border-t border-slate-800 pt-2 flex-wrap">
                            {['🔥', '💡', '🎮', '🙌', '😎'].map((emoji) => {
                              const count = post.reactions[emoji] || 0;
                              return (
                                <button
                                  key={emoji}
                                  onClick={() => handleReaction(post.id, emoji)}
                                  className="px-2 py-0.5 rounded-none bg-slate-950 hover:bg-slate-800 border border-slate-800 text-[10px] text-slate-450 transition-colors flex items-center gap-1 cursor-pointer"
                                >
                                  <span>{emoji}</span>
                                  {count > 0 && <span className="font-mono text-[9px] font-bold text-slate-300">{count}</span>}
                                </button>
                              );
                            })}
                          </div>

                          {/* Existing Comments list */}
                          {post.comments.length > 0 && (
                            <div className="bg-slate-950 rounded-none p-2.5 border border-slate-850 space-y-2 text-[9px] text-slate-300">
                              {post.comments.map((comm) => (
                                <div key={comm.id} className="border-l border-slate-800 pl-2">
                                  <div className="flex justify-between text-slate-500 font-mono font-bold uppercase text-[8px]">
                                    <span>{comm.author}</span>
                                    <span>{comm.timestamp}</span>
                                  </div>
                                  <p className="mt-0.5 leading-normal text-slate-350">{comm.text}</p>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Write Comment Box */}
                          <div className="flex gap-1.5 items-center">
                            <input
                              type="text"
                              value={commentInputs[post.id] || ''}
                              onChange={(e) => setCommentInputs({ ...commentInputs, [post.id]: e.target.value })}
                              placeholder="Write a comment..."
                              className="flex-1 bg-slate-950 border border-slate-800 rounded-none px-2.5 py-1.5 text-[10px] text-white focus:outline-none"
                            />
                            <button
                              onClick={() => handleAddComment(post.id)}
                              className="px-3 py-1.5 bg-sky-500 hover:bg-sky-400 text-slate-950 rounded-none text-[9px] font-black cursor-pointer uppercase"
                            >
                              Reply
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'booking' && (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <span className="text-[8px] font-mono text-emerald-400 uppercase tracking-widest font-black">GCash Reserve Interface</span>
                    <h3 className="text-sm font-bold text-slate-200">Reserve Session Cabin & Tickets</h3>
                    <p className="text-[10px] text-slate-400">Fill in details, enter your GCash transactional code, and compile your verified receipt ticket instantly.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                    {/* Reservation Form */}
                    <form onSubmit={handleBookingSubmit} className="md:col-span-7 bg-slate-900 border border-slate-850 p-4 rounded-xl space-y-3.5">
                      <h4 className="text-xs font-bold text-slate-200 uppercase pb-1.5 border-b border-slate-850 flex items-center gap-1.5">
                        <Ticket className="w-3.5 h-3.5 text-cyan-400" />
                        <span>1. Input Reservation Info</span>
                      </h4>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[8px] font-mono text-slate-500 block uppercase mb-1">Select Cabin Spec</label>
                          <select
                            value={bookingExperience}
                            onChange={(e) => setBookingExperience(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 rounded p-1.5 text-[10px] text-slate-300 focus:outline-none"
                          >
                            <option>Standard Room VR Cabin (Quest 3)</option>
                            <option>Pro Console Racing Rig (PS5)</option>
                            <option>VIP Group Space (Full Lounge)</option>
                          </select>
                        </div>
                        <div>
                          <label className="text-[8px] font-mono text-slate-500 block uppercase mb-1">Time Duration</label>
                          <select
                            value={bookingDuration}
                            onChange={(e) => setBookingDuration(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 rounded p-1.5 text-[10px] text-slate-300 focus:outline-none"
                          >
                            <option>1 Hour</option>
                            <option>2 Hours</option>
                            <option>3 Hours</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[8px] font-mono text-slate-500 block uppercase mb-1">Full Name</label>
                          <input
                            type="text"
                            value={bookingName}
                            onChange={(e) => setBookingName(e.target.value)}
                            required
                            placeholder="Juan Dela Cruz"
                            className="w-full bg-slate-950 border border-slate-800 rounded p-1.5 text-[10px] text-white focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="text-[8px] font-mono text-slate-500 block uppercase mb-1">Mobile number</label>
                          <input
                            type="tel"
                            value={bookingPhone}
                            onChange={(e) => setBookingPhone(e.target.value)}
                            required
                            placeholder="0917XXXXXXX"
                            className="w-full bg-slate-950 border border-slate-800 rounded p-1.5 text-[10px] text-white focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[8px] font-mono text-slate-500 block uppercase mb-1">Reservation Date</label>
                          <input
                            type="date"
                            value={bookingDate}
                            onChange={(e) => setBookingDate(e.target.value)}
                            required
                            className="w-full bg-slate-950 border border-slate-800 rounded p-1.5 text-[10px] text-slate-300 focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="text-[8px] font-mono text-slate-500 block uppercase mb-1">GCash Reference ID (13 Digits)</label>
                          <input
                            type="text"
                            value={gcashRef}
                            onChange={(e) => setGcashRef(e.target.value)}
                            required
                            maxLength={13}
                            placeholder="e.g. 5002130192384"
                            className="w-full bg-slate-950 border border-slate-800 rounded p-1.5 text-[10px] text-white focus:outline-none"
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={isBookingSubmitting}
                        className="w-full py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-black rounded text-[10px] uppercase tracking-wider cursor-pointer disabled:opacity-40"
                      >
                        {isBookingSubmitting ? 'Verifying payment...' : 'Compile Booking Receipt Ticket'}
                      </button>
                    </form>

                    {/* Pending Receipt Output */}
                    <div className="md:col-span-5 space-y-4">
                      {bookingTicket ? (
                        <div className="bg-gradient-to-br from-slate-900 to-slate-950 border border-emerald-500/30 rounded-xl p-4 space-y-3 shadow-lg relative overflow-hidden">
                          {/* Ticket Border notches */}
                          <div className="absolute top-1/2 -left-2 w-4 h-4 bg-slate-950 rounded-full border border-slate-850" />
                          <div className="absolute top-1/2 -right-2 w-4 h-4 bg-slate-950 rounded-full border border-slate-850" />
                          
                          <div className="flex justify-between items-center border-b border-dashed border-slate-800 pb-2">
                            <span className="text-[9px] font-mono text-emerald-400 font-bold uppercase tracking-wider">✓ VERIFIED RECEIPT</span>
                            <span className="text-[9px] font-mono text-slate-500">{bookingTicket.ticketId}</span>
                          </div>

                          <div className="space-y-1.5 text-[10px]">
                            <div className="flex justify-between">
                              <span className="text-slate-500">CLIENT</span>
                              <span className="font-bold text-slate-200">{bookingTicket.fullName}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-500">CONTACT</span>
                              <span className="text-slate-300 font-mono">{bookingTicket.mobileNumber}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-500">SETUP EXPERIENCE</span>
                              <span className="text-slate-300 font-bold">{bookingTicket.experienceName.slice(0, 20)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-500">DATE & DURATION</span>
                              <span className="text-slate-300">{bookingTicket.date} ({bookingTicket.duration})</span>
                            </div>
                            <div className="flex justify-between border-t border-slate-900 pt-2 mt-2">
                              <span className="text-slate-500 uppercase">Total Paid</span>
                              <span className="text-emerald-400 font-black font-mono">₱{bookingTicket.price}</span>
                            </div>
                          </div>

                          <div className="bg-emerald-950/30 border border-emerald-500/40 p-2 rounded text-[8px] text-emerald-400 font-mono flex items-center gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            <span>TRANS REF VERIFIED: {bookingTicket.gcashRef}</span>
                          </div>
                        </div>
                      ) : (
                        <div className="bg-slate-900 border border-slate-850 rounded-xl p-6 text-center space-y-2 h-44 flex flex-col justify-center">
                          <Ticket className="w-8 h-8 text-slate-700 mx-auto animate-bounce" />
                          <p className="text-[10px] font-semibold text-slate-400">No active ticket generated</p>
                          <p className="text-[9px] text-slate-500">Receipt credentials compile in real-time as you submit payment reference numbers above.</p>
                        </div>
                      )}

                      {/* Active queue DB monitoring */}
                      <div className="bg-slate-900 border border-slate-850 rounded-xl p-3 space-y-2">
                        <div className="flex justify-between items-center pb-1.5 border-b border-slate-850 text-[9px] text-slate-500 uppercase font-mono">
                          <span>ACTIVE QUEUE DB MONITOR</span>
                          <span>{activeTickets.length} REQUESTS</span>
                        </div>
                        <div className="space-y-1.5 max-h-24 overflow-y-auto">
                          {activeTickets.length > 0 ? (
                            activeTickets.map(tick => (
                              <div key={tick.ticketId} className="flex justify-between items-center text-[10px] bg-slate-950/80 p-1.5 rounded border border-slate-900">
                                <span className="font-mono text-cyan-400">{tick.ticketId}</span>
                                <span className="text-slate-300 truncate max-w-[80px]">{tick.fullName}</span>
                                <span className="bg-emerald-950 text-emerald-400 text-[8px] px-1.5 rounded font-mono uppercase"> verified</span>
                              </div>
                            ))
                          ) : (
                            <p className="text-[9px] text-slate-600 text-center py-2">Queue is empty. Compile tickets to populate.</p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'chat' && (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <span className="text-[8px] font-mono text-sky-500 uppercase tracking-widest font-black">VR Pasig Support Chat</span>
                    <h3 className="text-sm font-bold text-slate-200 uppercase">Customer Support Messenger</h3>
                    <p className="text-[10px] text-slate-400">Select an online agent and simulate live chat messaging regarding receipts or booking requests.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border border-slate-800 rounded-none overflow-hidden bg-slate-900 h-80">
                    {/* Agents Select Column */}
                    <div className="bg-slate-950 border-r border-slate-800 p-2.5 space-y-2 h-full overflow-y-auto">
                      <span className="text-[8px] font-mono text-slate-500 uppercase block mb-1 font-bold">ONLINE REPRESENTATIVES</span>
                      {SUPPORT_CHANNELS.map((agent) => (
                        <button
                          key={agent.id}
                          onClick={() => {
                            setActiveChannel(agent);
                            setLogs((prev) => [...prev, `Switched chat channel to ${agent.name}`]);
                          }}
                          className={`w-full text-left p-2 rounded-none border transition-all cursor-pointer flex items-center gap-2 ${activeChannel.id === agent.id ? 'bg-sky-500 border-sky-500 text-black' : 'bg-transparent border-transparent text-slate-400 hover:text-slate-250'}`}
                        >
                          <div className="h-6.5 w-6.5 rounded-none bg-slate-850 flex items-center justify-center font-bold text-xs shrink-0 select-none border border-slate-700">
                            {agent.avatar}
                          </div>
                          <div className="truncate flex-1">
                            <p className={`text-[10px] font-bold ${activeChannel.id === agent.id ? 'text-black' : 'text-slate-200'} uppercase`}>{agent.name}</p>
                            <p className={`text-[8px] truncate leading-none mt-0.5 ${activeChannel.id === agent.id ? 'text-slate-900 font-bold' : 'text-slate-500'} uppercase`}>{agent.role}</p>
                          </div>
                        </button>
                      ))}
                    </div>

                    {/* Chat Messages Log and Input Column */}
                    <div className="md:col-span-2 flex flex-col justify-between h-full bg-slate-950/20">
                      {/* Message Thread */}
                      <div className="flex-1 p-3 overflow-y-auto space-y-2 text-[10px]">
                        {(messages[activeChannel.id] || []).map((msg) => (
                          <div
                            key={msg.id}
                            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                          >
                            <div
                              className={`max-w-[80%] rounded-none p-2.5 leading-relaxed ${
                                msg.sender === 'user'
                                  ? 'bg-sky-500 text-slate-950 font-black'
                                  : 'bg-slate-900 text-slate-200 border border-slate-800'
                              }`}
                            >
                              <p className="whitespace-pre-wrap uppercase font-bold text-[9px]">{msg.text}</p>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Chat Input form */}
                      <form onSubmit={handleSendChat} className="p-2.5 border-t border-slate-800 bg-slate-950 flex gap-2">
                        <input
                          type="text"
                          value={chatInput}
                          onChange={(e) => setChatInput(e.target.value)}
                          placeholder="Type your message here..."
                          className="flex-1 bg-slate-950 border border-slate-800 rounded-none px-3 py-1.5 text-xs text-white focus:outline-none focus:border-sky-500"
                        />
                        <button
                          type="submit"
                          className="px-4 bg-sky-500 hover:bg-sky-400 text-slate-950 font-black rounded-none text-[10px] uppercase cursor-pointer"
                        >
                          Send
                        </button>
                      </form>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Simulated Live footer bar */}
            <div className="bg-slate-950 border-t border-slate-900 py-2 px-4 flex justify-between items-center text-[8px] font-mono text-slate-600">
              <span>VR PASIG CYBER ENGINE v2.5</span>
              <span>BUFFER BOOSTER: ACTIVE (⚡)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Terminal Sandbox Control Panel Footer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-slate-900 border border-slate-800 rounded-none p-6">
        {/* Real-time emulator logging monitor terminal */}
        <div className="lg:col-span-8 space-y-2">
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest flex items-center gap-1.5 font-bold">
            <Terminal className="w-3.5 h-3.5 text-sky-500" />
            <span>SANDBOX SYSTEM LOGGING DIARY</span>
          </span>
          <div
            ref={logTerminalRef}
            className="h-28 bg-slate-950 rounded-none p-3.5 border border-slate-800 font-mono text-[10px] text-slate-300 overflow-y-auto space-y-1.5 flex flex-col justify-start"
          >
            {logs.map((log, index) => (
              <div key={index} className="flex gap-2">
                <span className="text-sky-500/60 font-black">[{new Date().toLocaleTimeString()}]</span>
                <span className="text-slate-300 uppercase font-semibold">{log}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Flush caching utility */}
        <div className="lg:col-span-4 flex flex-col justify-between h-full space-y-3 lg:space-y-0">
          <div className="space-y-1">
            <h4 className="text-xs font-bold text-slate-200 uppercase">Diagnostics & Self-Healing</h4>
            <p className="text-[10px] text-slate-400 leading-normal uppercase">Experiencing render lagging or packet latency? Flush local emulator registers to reload fresh seed data.</p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleClearCache}
              className="flex-1 py-3 bg-slate-950 hover:bg-slate-850 border border-slate-800 text-slate-300 rounded-none text-xs font-mono font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer uppercase"
            >
              <Trash2 className="w-3.5 h-3.5 text-rose-500" />
              <span>Flush Cache</span>
            </button>
            <button
              onClick={() => {
                setLogs((prev) => [...prev, 'Running diagnostics on layout rendering blocks...', 'All systems clean. Viewport scaling optimized.']);
              }}
              className="flex-1 py-3 bg-slate-950 hover:bg-slate-850 border border-slate-800 text-slate-300 rounded-none text-xs font-mono font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer uppercase"
            >
              <RefreshCw className="w-3.5 h-3.5 text-sky-500" />
              <span>Self-Heal</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
