
import React, { useState, useCallback, useMemo } from 'react';
import { Page, User, SubscriptionTier, ContentItem, PricingPlan, NotificationType } from './types';
import { PRICING_PLANS, CONTENT_ITEMS } from './constants';
import { Header } from './components/Header';
import { PricingCard } from './components/PricingCard';
import { ContentCard } from './components/ContentCard';
import { Modal } from './components/Modal';
import { Notification } from './components/Notification';

const MOCK_USER: User = {
  id: 'user_123',
  name: 'Alex',
  email: 'alex.doe@example.com',
  subscription: null,
};

// --- App Context for State Management ---
interface AppContextType {
    user: User;
    setUser: React.Dispatch<React.SetStateAction<User>>;
    currentPage: Page;
    setCurrentPage: (page: Page, data?: any) => void;
    pageData: any;
    showNotification: (message: string, type?: 'success' | 'error' | 'info') => void;
}

const AppContext = React.createContext<AppContextType | null>(null);

const useAppContext = () => {
    const context = React.useContext(AppContext);
    if (!context) {
        throw new Error('useAppContext must be used within an AppProvider');
    }
    return context;
};

// --- Page Components (defined within App.tsx for simplicity) ---

const HomePage: React.FC = () => {
    const { setCurrentPage } = useAppContext();
    return (
        <div className="text-center py-20 md:py-32 animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
                Unlock Exclusive Content. <br />
                <span className="bg-gradient-to-r from-brand-purple to-pink-500 text-transparent bg-clip-text">
                    Elevate Your Knowledge.
                </span>
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-brand-gray-200">
                Join a global community of learners and creators. Get unlimited access to our curated library of courses, videos, and articles.
            </p>
            <div className="mt-10 flex justify-center gap-4">
                <button onClick={() => setCurrentPage(Page.Pricing)} className="bg-brand-purple hover:bg-brand-purple-light text-white font-semibold py-3 px-8 rounded-lg transition-transform transform hover:scale-105">
                    View Pricing Plans
                </button>
                <button onClick={() => setCurrentPage(Page.Content)} className="bg-brand-gray-700 hover:bg-brand-gray-600 text-white font-semibold py-3 px-8 rounded-lg transition-transform transform hover:scale-105">
                    Explore Content
                </button>
            </div>
        </div>
    );
};

const ContentPage: React.FC = () => {
    const { user, setCurrentPage } = useAppContext();
    const userTier = user.subscription?.tier ?? SubscriptionTier.FREE;

    const handleContentClick = (item: ContentItem) => {
        setCurrentPage(Page.ContentDetail, item);
    };

    return (
        <div className="py-12 animate-fade-in">
            <h2 className="text-3xl font-bold text-center mb-10">Content Library</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {CONTENT_ITEMS.map(item => (
                    <ContentCard key={item.id} item={item} userTier={userTier} onClick={handleContentClick} />
                ))}
            </div>
        </div>
    );
};

const ContentDetailPage: React.FC = () => {
    const { pageData, setCurrentPage } = useAppContext();
    const item = pageData as ContentItem;

    if (!item) {
        return (
            <div className="text-center py-20">
                <p>Content not found. Please go back.</p>
                <button onClick={() => setCurrentPage(Page.Content)} className="mt-4 bg-brand-purple text-white px-4 py-2 rounded">
                    Back to Content
                </button>
            </div>
        );
    }
    
    return (
        <div className="py-12 max-w-4xl mx-auto animate-slide-up">
            <button onClick={() => setCurrentPage(Page.Content)} className="mb-8 text-brand-purple hover:underline">
                &larr; Back to Library
            </button>
            <img src={item.thumbnailUrl} alt={item.title} className="w-full h-64 object-cover rounded-lg mb-8" />
            <h1 className="text-4xl font-bold mb-4">{item.title}</h1>
            <p className="text-lg text-brand-gray-200 mb-8">{item.description}</p>
            <div className="prose prose-invert lg:prose-xl bg-brand-gray-800 p-8 rounded-md">
                <p>{item.fullContent}</p>
                {item.type === 'video' && (
                    <div className="mt-8 aspect-video bg-black rounded flex items-center justify-center">
                        <p className="text-white">Mock Video Player</p>
                    </div>
                )}
            </div>

            {/* Mock Comments Section */}
            <div className="mt-12">
                <h3 className="text-2xl font-bold mb-6">Comments (3)</h3>
                <div className="space-y-6">
                    <div className="flex space-x-4">
                        <div className="w-12 h-12 bg-blue-500 rounded-full flex-shrink-0"></div>
                        <div>
                            <p className="font-bold">Sarah J.</p>
                            <p className="text-brand-gray-200">This was an amazing course, learned so much!</p>
                        </div>
                    </div>
                    <div className="flex space-x-4">
                        <div className="w-12 h-12 bg-green-500 rounded-full flex-shrink-0"></div>
                        <div>
                            <p className="font-bold">Mike R.</p>
                            <p className="text-brand-gray-200">Could you do a follow-up on performance optimization?</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const PricingPage: React.FC = () => {
    const { user, setUser, showNotification } = useAppContext();
    const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState<{plan: PricingPlan; cycle: 'monthly' | 'yearly'} | null>(null);

    const handleSubscribeClick = (plan: PricingPlan, cycle: 'monthly' | 'yearly') => {
        setSelectedPlan({ plan, cycle });
        setIsModalOpen(true);
    };

    const handleConfirmPayment = () => {
        if (!selectedPlan) return;

        const expiryDate = new Date();
        if (selectedPlan.cycle === 'monthly') {
            expiryDate.setMonth(expiryDate.getMonth() + 1);
        } else {
            expiryDate.setFullYear(expiryDate.getFullYear() + 1);
        }

        setUser(prevUser => ({
            ...prevUser,
            subscription: {
                tier: selectedPlan.plan.tier,
                plan: selectedPlan.cycle,
                expiry: expiryDate.toISOString().split('T')[0],
            },
        }));
        
        setIsModalOpen(false);
        showNotification(`Successfully subscribed to ${selectedPlan.plan.name}!`, 'success');
    };
    
    const userTier = user.subscription?.tier ?? SubscriptionTier.FREE;

    return (
        <div className="py-12 animate-fade-in">
            <h2 className="text-3xl font-bold text-center">Flexible Pricing Plans</h2>
            <p className="text-center mt-2 text-brand-gray-200">Choose the plan that's right for you.</p>

            <div className="flex justify-center my-8">
                <div className="bg-brand-gray-800 p-1 rounded-full flex space-x-1">
                    <button onClick={() => setBillingCycle('monthly')} className={`px-6 py-2 rounded-full text-sm font-semibold ${billingCycle === 'monthly' ? 'bg-brand-purple text-white' : 'text-brand-gray-200'}`}>
                        Monthly
                    </button>
                    <button onClick={() => setBillingCycle('yearly')} className={`px-6 py-2 rounded-full text-sm font-semibold ${billingCycle === 'yearly' ? 'bg-brand-purple text-white' : 'text-brand-gray-200'}`}>
                        Yearly (Save 20%)
                    </button>
                </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto relative">
                {PRICING_PLANS.filter(p => p.priceMonthly > 0).map(plan => (
                    <PricingCard 
                        key={plan.id} 
                        plan={plan} 
                        billingCycle={billingCycle} 
                        onSubscribe={handleSubscribeClick}
                        currentTier={userTier}
                    />
                ))}
            </div>
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Confirm Your Subscription">
                {selectedPlan && (
                    <div>
                        <p className="text-brand-gray-200 mb-4">You are subscribing to the <span className="font-bold text-white">{selectedPlan.plan.name}</span> plan ({selectedPlan.cycle}).</p>
                        <p className="text-2xl font-bold text-white mb-6">
                            Total: ${selectedPlan.cycle === 'monthly' ? selectedPlan.plan.priceMonthly : selectedPlan.plan.priceYearly}
                        </p>
                        <p className="text-sm text-brand-gray-200 mb-6">This is a mock payment screen. No real payment will be processed.</p>
                        <button onClick={handleConfirmPayment} className="w-full bg-brand-purple hover:bg-brand-purple-light text-white font-semibold py-3 rounded-lg">
                            Confirm Payment
                        </button>
                    </div>
                )}
            </Modal>
        </div>
    );
};

const ProfilePage: React.FC = () => {
    const { user, setUser, showNotification } = useAppContext();

    const handleCancel = () => {
        setUser(prev => ({...prev, subscription: null}));
        showNotification('Your subscription has been cancelled.', 'info');
    };
    
    const subscriptionName = user.subscription ? PRICING_PLANS.find(p => p.tier === user.subscription?.tier)?.name : 'None';

    return (
        <div className="max-w-2xl mx-auto py-12 animate-fade-in">
            <h2 className="text-3xl font-bold mb-8">My Profile</h2>
            <div className="bg-brand-gray-800 p-8 rounded-lg">
                <div className="mb-6">
                    <label className="block text-sm font-medium text-brand-gray-200">Name</label>
                    <p className="text-lg text-white">{user.name}</p>
                </div>
                <div className="mb-6">
                    <label className="block text-sm font-medium text-brand-gray-200">Email</label>
                    <p className="text-lg text-white">{user.email}</p>
                </div>
                 <div className="mb-8">
                    <label className="block text-sm font-medium text-brand-gray-200">Current Subscription</label>
                    {user.subscription ? (
                        <>
                           <p className="text-lg text-white">{subscriptionName} ({user.subscription.plan})</p>
                           <p className="text-sm text-brand-gray-200">Renews on: {user.subscription.expiry}</p>
                        </>
                    ) : (
                        <p className="text-lg text-white">No active subscription.</p>
                    )}
                </div>
                {user.subscription && (
                     <button onClick={handleCancel} className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-6 rounded-lg">
                         Cancel Subscription
                     </button>
                )}
            </div>
        </div>
    );
};


// --- Main App Component ---

const App: React.FC = () => {
  const [user, setUser] = useState<User>(MOCK_USER);
  const [currentPage, _setCurrentPage] = useState<Page>(Page.Home);
  const [pageData, setPageData] = useState<any>(null);
  const [notification, setNotification] = useState<NotificationType | null>(null);

  const setCurrentPage = (page: Page, data: any = null) => {
    _setCurrentPage(page);
    setPageData(data);
    window.scrollTo(0, 0);
  };
  
  const showNotification = useCallback((message: string, type: 'success' | 'error' | 'info' = 'info') => {
      setNotification({ id: Date.now(), message, type });
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case Page.Home: return <HomePage />;
      case Page.Content: return <ContentPage />;
      case Page.ContentDetail: return <ContentDetailPage />;
      case Page.Pricing: return <PricingPage />;
      case Page.Profile: return <ProfilePage />;
      default: return <HomePage />;
    }
  };

  const contextValue = useMemo(() => ({
    user,
    setUser,
    currentPage,
    setCurrentPage,
    pageData,
    showNotification,
  }), [user, currentPage, pageData, showNotification]);

  return (
    <AppContext.Provider value={contextValue}>
      <div className="min-h-screen flex flex-col">
        <Header user={user} currentPage={currentPage} setCurrentPage={setCurrentPage} />
        <main className="flex-grow container mx-auto px-6">
          {renderPage()}
        </main>
        <Notification notification={notification} onClose={() => setNotification(null)} />
      </div>
    </AppContext.Provider>
  );
};

export default App;
