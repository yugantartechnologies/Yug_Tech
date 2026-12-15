import React from 'react';
import { FileText, BarChart3, Video, Lightbulb } from 'lucide-react';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { Button, PageHero, SectionHeader } from '../components/ui';

export default function BacklinkGuide() {
    const backlinkStrategies = [
        {
            title: "Local Business Directories",
            platforms: [
                "Google My Business",
                "Bing Places",
                "Apple Maps Connect",
                "Facebook Business Page",
                "JustDial",
                "IndiaMart",
                "TradeIndia",
                "Yellow Pages India"
            ],
            tips: "Ensure consistent NAP (Name, Address, Phone) across all listings"
        },
        {
            title: "Industry-Specific Directories",
            platforms: [
                "Clutch.co",
                "GoodFirms",
                "ITFirms",
                "AppFutura",
                "DesignRush",
                "TopDevelopers",
                "TechBehemoths"
            ],
            tips: "Focus on technology and software development directories"
        },
        {
            title: "Local Community & Forums",
            platforms: [
                "Reddit (r/India, r/Entrepreneur)",
                "Quora",
                "Stack Overflow",
                "GitHub Community",
                "LinkedIn Groups",
                "Facebook Groups (Ahmedabad Tech)"
            ],
            tips: "Provide valuable answers and establish expertise"
        },
        {
            title: "Content Sharing Platforms",
            platforms: [
                "Medium",
                "Dev.to",
                "Hashnode",
                "Hackernoon",
                "Towards Data Science",
                "Analytics Vidhya"
            ],
            tips: "Publish high-quality technical articles and tutorials"
        },
        {
            title: "Guest Posting Opportunities",
            platforms: [
                "Tech Blogs",
                "Industry Publications",
                "Local News Websites",
                "Educational Platforms",
                "Startup Blogs"
            ],
            tips: "Offer to write about Ahmedabad's tech ecosystem"
        },
        {
            title: "Social Media & Influencer Outreach",
            platforms: [
                "LinkedIn Influencers",
                "Tech YouTubers",
                "Instagram Tech Pages",
                "Twitter Tech Communities",
                "Facebook Tech Groups"
            ],
            tips: "Share your expertise and collaborate with local influencers"
        }
    ];

    const localKeywords = [
        "IT company Ahmedabad",
        "software development Ahmedabad",
        "web development company Ahmedabad",
        "mobile app development Ahmedabad",
        "best IT services Memnagar Ahmedabad",
        "tech company Gurukul Road Memnagar",
        "IT consultancy Ahmedabad",
        "digital marketing Ahmedabad"
    ];

    const contentIdeas = [
        {
            title: "Technical Articles",
            description: "Write in-depth tutorials on MERN stack, Python, AI/ML, and trending technologies",
            Icon: FileText,
        },
        {
            title: "Industry Reports",
            description: "Create reports on Ahmedabad's tech ecosystem and IT industry trends",
            Icon: BarChart3,
        },
        {
            title: "Video Content",
            description: "Produce YouTube videos on coding tutorials and career guidance",
            Icon: Video,
        },
    ];

    const actionPlan = [
        {
            title: "Week 1: Foundation",
            description: "Set up Google My Business, claim listings, optimize social profiles",
        },
        {
            title: "Week 2: Content Creation",
            description: "Publish 3-5 blog posts and share on relevant communities",
        },
        {
            title: "Week 3: Outreach",
            description: "Contact local blogs, forums, and industry directories for backlinks",
        },
        {
            title: "Week 4: Monitoring & Scaling",
            description: "Track backlinks, analyze performance, and scale successful strategies",
        },
    ];

    return (
        <div className="min-h-screen flex flex-col bg-brand-surface text-brand-text">
            <Navbar />
            <PageHero
                subtitle="SEO Guide"
                title="Backlink Generation Guide"
                description="Complete strategy for building high-quality backlinks for YugAntar Technologies"
                bgImage="https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=1200&h=400&fit=crop"
            />

            <main className="flex-grow py-14 sm:py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-24">
                    {/* Introduction */}
                    <SectionHeader
                        eyebrow="Overview"
                        title="Backlink Building Strategy for Ahmedabad IT Company"
                        description="This comprehensive guide outlines proven strategies to build high-quality backlinks for YugAntar Technologies, focusing on local Ahmedabad market and technical expertise."
                    />

                    {/* Local Keywords */}
                    <section>
                        <SectionHeader
                            eyebrow="Keywords"
                            title="Target Local Keywords"
                            size="sm"
                            className="mb-8"
                        />
                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {localKeywords.map((keyword) => (
                                <div
                                    key={keyword}
                                    className="bg-white border border-brand-border rounded-xl px-4 py-3 text-center hover:border-brand-blue/50 hover:shadow-brand transition duration-300"
                                >
                                    <span className="text-brand-blue font-semibold text-sm">{keyword}</span>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Backlink Strategies */}
                    <section>
                        <SectionHeader
                            eyebrow="Strategies"
                            title="Backlink Strategies"
                            description="Six proven channels for earning quality links and local authority."
                            className="mb-10"
                        />
                        <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
                            {backlinkStrategies.map((strategy) => (
                                <div
                                    key={strategy.title}
                                    className="bg-white border border-brand-border rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-sm hover:shadow-brand hover:border-brand-blue/40 transition duration-300"
                                >
                                    <div>
                                        <h3 className="font-display text-xl font-bold text-brand-navy mb-4">
                                            {strategy.title}
                                        </h3>
                                        <h4 className="font-semibold text-brand-muted mb-3 text-xs uppercase tracking-wider">
                                            Platforms
                                        </h4>
                                        <ul className="space-y-2 mb-6">
                                            {strategy.platforms.map((platform) => (
                                                <li key={platform} className="text-brand-text text-sm flex items-center">
                                                    <span className="w-1.5 h-1.5 bg-brand-orange rounded-full mr-3 flex-shrink-0" />
                                                    {platform}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div className="bg-primary-50 border border-primary-100 rounded-xl p-4 mt-auto">
                                        <h4 className="font-semibold text-brand-blue mb-1.5 flex items-center gap-2 text-sm">
                                            <Lightbulb className="w-4 h-4" aria-hidden="true" />
                                            Pro Tip
                                        </h4>
                                        <p className="text-brand-text text-xs sm:text-sm leading-relaxed">{strategy.tips}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Content Creation Strategy */}
                    <section>
                        <SectionHeader
                            eyebrow="Content"
                            title="Content Creation for Backlinks"
                            className="mb-10"
                        />
                        <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
                            {contentIdeas.map(({ title, description, Icon }) => (
                                <div
                                    key={title}
                                    className="text-center p-6 sm:p-8 rounded-2xl bg-white border border-brand-border shadow-sm"
                                >
                                    <div className="w-14 h-14 bg-primary-50 border border-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4 text-brand-blue">
                                        <Icon className="w-6 h-6" aria-hidden="true" />
                                    </div>
                                    <h4 className="font-display font-bold text-brand-navy mb-2">{title}</h4>
                                    <p className="text-brand-muted text-sm leading-relaxed">{description}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Action Plan */}
                    <section>
                        <SectionHeader
                            eyebrow="Roadmap"
                            title="30-Day Action Plan"
                            className="mb-10"
                        />
                        <div className="max-w-3xl mx-auto bg-white border border-brand-border rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
                            {actionPlan.map((step, index) => (
                                <div key={step.title} className="flex items-start gap-4">
                                    <div className="w-9 h-9 bg-brand-orange text-white rounded-lg flex items-center justify-center font-bold text-sm flex-shrink-0 mt-0.5">
                                        {index + 1}
                                    </div>
                                    <div>
                                        <h4 className="font-display font-bold text-brand-navy text-lg">{step.title}</h4>
                                        <p className="text-brand-muted text-sm mt-1">{step.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Call to Action */}
                    <section className="relative overflow-hidden bg-[#024430] rounded-[12px] px-6 py-12 sm:p-14 text-center">
                        <div className="relative z-10 max-w-2xl mx-auto space-y-5">
                            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#FFE7BB]">
                                Ready to Build Backlinks?
                            </h3>
                            <p className="text-slate-300 leading-relaxed">
                                Start implementing these strategies today to improve your search rankings and online visibility.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
                                <Button to="/blog" size="lg">
                                    Read Our Blog Posts
                                </Button>
                                <Button
                                    to="/contact"
                                    size="lg"
                                    variant="secondary"
                                >
                                    Get Backlink Consultation
                                </Button>
                            </div>
                        </div>
                    </section>
                </div>
            </main>

            <Footer />
        </div>
    );
}

