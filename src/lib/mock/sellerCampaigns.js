// Mock seller campaigns data
export const mockSellerCampaigns = [
    {
        id: "camp_001",
        seller: {
            name: "TechGadget Pro",
            code: "TGP001",
            avatarUrl: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=40&h=40&fit=crop&crop=face",
            rating: 4.8
        },
        campaignType: "Open to all",
        campaignName: "Tech Gadgets Summer Collection",
        registrationStart: "2025-07-15T00:00:00Z",
        registrationEnd: "2025-08-15T23:59:59Z",
        campaignStart: "2025-07-15T00:00:00Z",
        campaignEnd: "2025-09-15T23:59:59Z",
        commissionMin: 8,
        commissionMax: 16,
        commissionNote: "vs. open collab 10%",
        exclusives: ["Discount", "Bundling"],
        status: "Open",
        productsCount: 45,
        sampleQuantityAvg: 2
    },
    {
        id: "camp_002",
        seller: {
            name: "Fashion Forward",
            code: "FF002",
            avatarUrl: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face",
            rating: 4.6
        },
        campaignType: "Targeted",
        campaignName: "Spring Fashion Launch",
        registrationStart: "2025-08-01T00:00:00Z",
        registrationEnd: "2025-08-31T23:59:59Z",
        campaignStart: "2025-08-01T00:00:00Z",
        campaignEnd: "2025-10-01T23:59:59Z",
        commissionMin: 12,
        commissionMax: 20,
        commissionNote: "Premium rates for fashion influencers",
        exclusives: ["Product only on TikTok Shop"],
        status: "Open",
        productsCount: 28,
        sampleQuantityAvg: 3
    },
    {
        id: "camp_003",
        seller: {
            name: "Home Essentials",
            code: "HE003",
            avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
            rating: 4.9
        },
        campaignType: "Open to all",
        campaignName: "Kitchen & Home Collection",
        registrationStart: "2025-09-01T00:00:00Z",
        registrationEnd: "2025-09-30T23:59:59Z",
        campaignStart: "2025-09-01T00:00:00Z",
        campaignEnd: "2025-11-30T23:59:59Z",
        commissionMin: 10,
        commissionMax: 15,
        commissionNote: "vs. open collab 8%",
        exclusives: [],
        status: "Open",
        productsCount: 32,
        sampleQuantityAvg: 1
    },
    {
        id: "camp_004",
        seller: {
            name: "Beauty Box",
            code: "BB004",
            avatarUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face",
            rating: 4.7
        },
        campaignType: "Targeted",
        campaignName: "Beauty & Skincare Essentials",
        registrationStart: "2025-06-01T00:00:00Z",
        registrationEnd: "2025-07-01T23:59:59Z",
        campaignStart: "2025-07-02T00:00:00Z",
        campaignEnd: "2025-08-02T23:59:59Z",
        commissionMin: 15,
        commissionMax: 25,
        commissionNote: "High rates for beauty influencers",
        exclusives: ["Bundling", "Product only on TikTok Shop"],
        status: "Open",
        productsCount: 18,
        sampleQuantityAvg: 4
    },
    {
        id: "camp_005",
        seller: {
            name: "Sports Gear Plus",
            code: "SGP005",
            avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
            rating: 4.5
        },
        campaignType: "Open to all",
        campaignName: "Fitness Equipment Collection",
        registrationStart: "2025-07-01T00:00:00Z",
        registrationEnd: "2025-07-31T23:59:59Z",
        campaignStart: "2025-08-01T00:00:00Z",
        campaignEnd: "2025-08-31T23:59:59Z",
        commissionMin: 8,
        commissionMax: 12,
        commissionNote: "vs. open collab 6%",
        exclusives: [],
        status: "Closed",
        productsCount: 25,
        sampleQuantityAvg: 2
    },
    {
        id: "camp_006",
        seller: {
            name: "Digital Downloads",
            code: "DD006",
            avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face",
            rating: 4.3
        },
        campaignType: "Targeted",
        campaignName: "Digital Art & Templates",
        registrationStart: "2025-10-01T00:00:00Z",
        registrationEnd: "2025-10-31T23:59:59Z",
        campaignStart: "2025-11-01T00:00:00Z",
        campaignEnd: "2025-12-31T23:59:59Z",
        commissionMin: 20,
        commissionMax: 30,
        commissionNote: "Digital products - higher margins",
        exclusives: ["Product only on TikTok Shop"],
        status: "Upcoming",
        productsCount: 12,
        sampleQuantityAvg: 0
    },
    {
        id: "camp_007",
        seller: {
            name: "Pet Supplies Co",
            code: "PSC007",
            avatarUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=40&h=40&fit=crop&crop=face",
            rating: 4.8
        },
        campaignType: "Open to all",
        campaignName: "Pet Care Essentials",
        registrationStart: "2025-07-20T00:00:00Z",
        registrationEnd: "2025-08-20T23:59:59Z",
        campaignStart: "2025-07-20T00:00:00Z",
        campaignEnd: "2025-09-20T23:59:59Z",
        commissionMin: 10,
        commissionMax: 18,
        commissionNote: "vs. open collab 12%",
        exclusives: ["Discount"],
        status: "Open",
        productsCount: 35,
        sampleQuantityAvg: 2
    },
    {
        id: "camp_008",
        seller: {
            name: "Artisan Crafts",
            code: "AC008",
            avatarUrl: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face",
            rating: 4.4
        },
        campaignType: "Targeted",
        campaignName: "Handmade Jewelry Collection",
        registrationStart: "2025-06-15T00:00:00Z",
        registrationEnd: "2025-07-15T23:59:59Z",
        campaignStart: "2025-07-16T00:00:00Z",
        campaignEnd: "2025-09-16T23:59:59Z",
        commissionMin: 18,
        commissionMax: 28,
        commissionNote: "Artisan products - premium rates",
        exclusives: ["Bundling"],
        status: "Open",
        productsCount: 15,
        sampleQuantityAvg: 3
    },
    {
        id: "camp_009",
        seller: {
            name: "Gourmet Foods",
            code: "GF009",
            avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
            rating: 4.9
        },
        campaignType: "Open to all",
        campaignName: "Organic Food & Snacks",
        registrationStart: "2025-08-10T00:00:00Z",
        registrationEnd: "2025-09-10T23:59:59Z",
        campaignStart: "2025-08-10T00:00:00Z",
        campaignEnd: "2025-10-10T23:59:59Z",
        commissionMin: 12,
        commissionMax: 20,
        commissionNote: "vs. open collab 15%",
        exclusives: ["Discount", "Bundling"],
        status: "Open",
        productsCount: 42,
        sampleQuantityAvg: 2
    },
    {
        id: "camp_010",
        seller: {
            name: "Baby Essentials",
            code: "BE010",
            avatarUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face",
            rating: 4.6
        },
        campaignType: "Targeted",
        campaignName: "Baby Care & Toys",
        registrationStart: "2024-01-18T00:00:00Z",
        registrationEnd: "2024-02-18T23:59:59Z",
        campaignStart: "2024-02-19T00:00:00Z",
        campaignEnd: "2024-04-19T23:59:59Z",
        commissionMin: 15,
        commissionMax: 22,
        commissionNote: "Family content creators preferred",
        exclusives: ["Product only on TikTok Shop"],
        status: "Open",
        productsCount: 28,
        sampleQuantityAvg: 3
    },
    {
        id: "camp_011",
        seller: {
            name: "Auto Parts Direct",
            code: "APD011",
            avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
            rating: 4.2
        },
        campaignType: "Open to all",
        campaignName: "Automotive Accessories",
        registrationStart: "2024-01-03T00:00:00Z",
        registrationEnd: "2024-01-18T23:59:59Z",
        campaignStart: "2024-01-19T00:00:00Z",
        campaignEnd: "2024-03-19T23:59:59Z",
        commissionMin: 8,
        commissionMax: 14,
        commissionNote: "vs. open collab 10%",
        exclusives: [],
        status: "Closed",
        productsCount: 38,
        sampleQuantityAvg: 1
    },
    {
        id: "camp_012",
        seller: {
            name: "Book Haven",
            code: "BH012",
            avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face",
            rating: 4.7
        },
        campaignType: "Targeted",
        campaignName: "Educational Books & Resources",
        registrationStart: "2024-01-30T00:00:00Z",
        registrationEnd: "2024-02-28T23:59:59Z",
        campaignStart: "2024-03-01T00:00:00Z",
        campaignEnd: "2024-05-01T23:59:59Z",
        commissionMin: 12,
        commissionMax: 18,
        commissionNote: "Educational content creators",
        exclusives: ["Discount"],
        status: "Upcoming",
        productsCount: 22,
        sampleQuantityAvg: 2
    },
    {
        id: "camp_013",
        seller: {
            name: "Jewelry Craft",
            code: "JC013",
            avatarUrl: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face",
            rating: 4.8
        },
        campaignType: "Targeted",
        campaignName: "Luxury Jewelry Collection",
        registrationStart: "2024-01-22T00:00:00Z",
        registrationEnd: "2024-02-22T23:59:59Z",
        campaignStart: "2024-02-23T00:00:00Z",
        campaignEnd: "2024-04-23T23:59:59Z",
        commissionMin: 20,
        commissionMax: 30,
        commissionNote: "Luxury products - premium rates",
        exclusives: ["Bundling", "Product only on TikTok Shop"],
        status: "Open",
        productsCount: 18,
        sampleQuantityAvg: 4
    },
    {
        id: "camp_014",
        seller: {
            name: "Garden Tools",
            code: "GT014",
            avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
            rating: 4.5
        },
        campaignType: "Open to all",
        campaignName: "Gardening & Outdoor Tools",
        registrationStart: "2024-01-14T00:00:00Z",
        registrationEnd: "2024-01-29T23:59:59Z",
        campaignStart: "2024-01-30T00:00:00Z",
        campaignEnd: "2024-03-30T23:59:59Z",
        commissionMin: 10,
        commissionMax: 16,
        commissionNote: "vs. open collab 12%",
        exclusives: ["Discount"],
        status: "Open",
        productsCount: 30,
        sampleQuantityAvg: 2
    },
    {
        id: "camp_015",
        seller: {
            name: "Tech Accessories",
            code: "TA015",
            avatarUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=40&h=40&fit=crop&crop=face",
            rating: 4.6
        },
        campaignType: "Open to all",
        campaignName: "Smartphone & Tech Accessories",
        registrationStart: "2024-01-07T00:00:00Z",
        registrationEnd: "2024-01-22T23:59:59Z",
        campaignStart: "2024-01-23T00:00:00Z",
        campaignEnd: "2024-03-23T23:59:59Z",
        commissionMin: 8,
        commissionMax: 15,
        commissionNote: "vs. open collab 10%",
        exclusives: ["Bundling"],
        status: "Open",
        productsCount: 55,
        sampleQuantityAvg: 2
    },
    {
        id: "camp_016",
        seller: {
            name: "Fitness Equipment",
            code: "FE016",
            avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
            rating: 4.4
        },
        campaignType: "Targeted",
        campaignName: "Home Fitness Equipment",
        registrationStart: "2024-01-28T00:00:00Z",
        registrationEnd: "2024-02-28T23:59:59Z",
        campaignStart: "2024-03-01T00:00:00Z",
        campaignEnd: "2024-05-01T23:59:59Z",
        commissionMin: 12,
        commissionMax: 20,
        commissionNote: "Fitness influencers preferred",
        exclusives: ["Product only on TikTok Shop"],
        status: "Upcoming",
        productsCount: 25,
        sampleQuantityAvg: 3
    },
    {
        id: "camp_017",
        seller: {
            name: "Kitchen Essentials",
            code: "KE017",
            avatarUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face",
            rating: 4.7
        },
        campaignType: "Open to all",
        campaignName: "Kitchen & Cooking Tools",
        registrationStart: "2024-01-11T00:00:00Z",
        registrationEnd: "2024-01-26T23:59:59Z",
        campaignStart: "2024-01-27T00:00:00Z",
        campaignEnd: "2024-03-27T23:59:59Z",
        commissionMin: 10,
        commissionMax: 18,
        commissionNote: "vs. open collab 12%",
        exclusives: ["Discount", "Bundling"],
        status: "Open",
        productsCount: 40,
        sampleQuantityAvg: 2
    },
    {
        id: "camp_018",
        seller: {
            name: "Toy Store",
            code: "TS018",
            avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face",
            rating: 4.3
        },
        campaignType: "Open to all",
        campaignName: "Educational Toys & Games",
        registrationStart: "2024-01-09T00:00:00Z",
        registrationEnd: "2024-01-24T23:59:59Z",
        campaignStart: "2024-01-25T00:00:00Z",
        campaignEnd: "2024-03-25T23:59:59Z",
        commissionMin: 8,
        commissionMax: 14,
        commissionNote: "vs. open collab 10%",
        exclusives: [],
        status: "Closed",
        productsCount: 35,
        sampleQuantityAvg: 2
    },
    {
        id: "camp_019",
        seller: {
            name: "Outdoor Gear",
            code: "OG019",
            avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
            rating: 4.6
        },
        campaignType: "Targeted",
        campaignName: "Camping & Outdoor Equipment",
        registrationStart: "2024-01-26T00:00:00Z",
        registrationEnd: "2024-02-26T23:59:59Z",
        campaignStart: "2024-02-27T00:00:00Z",
        campaignEnd: "2024-04-27T23:59:59Z",
        commissionMin: 15,
        commissionMax: 22,
        commissionNote: "Outdoor adventure content creators",
        exclusives: ["Bundling"],
        status: "Open",
        productsCount: 28,
        sampleQuantityAvg: 3
    },
    {
        id: "camp_020",
        seller: {
            name: "Music Instruments",
            code: "MI020",
            avatarUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=40&h=40&fit=crop&crop=face",
            rating: 4.8
        },
        campaignType: "Targeted",
        campaignName: "Musical Instruments & Accessories",
        registrationStart: "2024-01-31T00:00:00Z",
        registrationEnd: "2024-02-29T23:59:59Z",
        campaignStart: "2024-03-01T00:00:00Z",
        campaignEnd: "2024-05-01T23:59:59Z",
        commissionMin: 18,
        commissionMax: 25,
        commissionNote: "Music content creators preferred",
        exclusives: ["Product only on TikTok Shop"],
        status: "Upcoming",
        productsCount: 20,
        sampleQuantityAvg: 2
    },
    {
        id: "camp_021",
        seller: {
            name: "Health Supplements",
            code: "HS021",
            avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
            rating: 4.4
        },
        campaignType: "Targeted",
        campaignName: "Health & Wellness Supplements",
        registrationStart: "2024-01-16T00:00:00Z",
        registrationEnd: "2024-02-16T23:59:59Z",
        campaignStart: "2024-02-17T00:00:00Z",
        campaignEnd: "2024-04-17T23:59:59Z",
        commissionMin: 20,
        commissionMax: 30,
        commissionNote: "Health & fitness influencers",
        exclusives: ["Bundling", "Product only on TikTok Shop"],
        status: "Open",
        productsCount: 15,
        sampleQuantityAvg: 3
    },
    {
        id: "camp_022",
        seller: {
            name: "Office Supplies",
            code: "OS022",
            avatarUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face",
            rating: 4.2
        },
        campaignType: "Open to all",
        campaignName: "Office & Stationery Essentials",
        registrationStart: "2024-01-04T00:00:00Z",
        registrationEnd: "2024-01-19T23:59:59Z",
        campaignStart: "2024-01-20T00:00:00Z",
        campaignEnd: "2024-03-20T23:59:59Z",
        commissionMin: 6,
        commissionMax: 12,
        commissionNote: "vs. open collab 8%",
        exclusives: [],
        status: "Closed",
        productsCount: 45,
        sampleQuantityAvg: 1
    },
    {
        id: "camp_023",
        seller: {
            name: "Art Supplies",
            code: "AS023",
            avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face",
            rating: 4.5
        },
        campaignType: "Open to all",
        campaignName: "Art & Craft Materials",
        registrationStart: "2024-01-13T00:00:00Z",
        registrationEnd: "2024-01-28T23:59:59Z",
        campaignStart: "2024-01-29T00:00:00Z",
        campaignEnd: "2024-03-29T23:59:59Z",
        commissionMin: 10,
        commissionMax: 16,
        commissionNote: "vs. open collab 12%",
        exclusives: ["Discount"],
        status: "Open",
        productsCount: 38,
        sampleQuantityAvg: 2
    },
    {
        id: "camp_024",
        seller: {
            name: "Pet Food Plus",
            code: "PFP024",
            avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
            rating: 4.7
        },
        campaignType: "Targeted",
        campaignName: "Premium Pet Food & Treats",
        registrationStart: "2024-01-24T00:00:00Z",
        registrationEnd: "2024-02-24T23:59:59Z",
        campaignStart: "2024-02-25T00:00:00Z",
        campaignEnd: "2024-04-25T23:59:59Z",
        commissionMin: 12,
        commissionMax: 18,
        commissionNote: "Pet content creators preferred",
        exclusives: ["Product only on TikTok Shop"],
        status: "Open",
        productsCount: 25,
        sampleQuantityAvg: 3
    },
    {
        id: "camp_025",
        seller: {
            name: "Smart Home",
            code: "SH025",
            avatarUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=40&h=40&fit=crop&crop=face",
            rating: 4.8
        },
        campaignType: "Open to all",
        campaignName: "Smart Home & IoT Devices",
        registrationStart: "2024-01-06T00:00:00Z",
        registrationEnd: "2024-01-21T23:59:59Z",
        campaignStart: "2024-01-22T00:00:00Z",
        campaignEnd: "2024-03-22T23:59:59Z",
        commissionMin: 10,
        commissionMax: 18,
        commissionNote: "vs. open collab 12%",
        exclusives: ["Bundling"],
        status: "Open",
        productsCount: 32,
        sampleQuantityAvg: 2
    },
    {
        id: "camp_026",
        seller: {
            name: "Craft Beer",
            code: "CB026",
            avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
            rating: 4.3
        },
        campaignType: "Targeted",
        campaignName: "Craft Beer & Beverages",
        registrationStart: "2024-01-27T00:00:00Z",
        registrationEnd: "2024-02-27T23:59:59Z",
        campaignStart: "2024-02-28T00:00:00Z",
        campaignEnd: "2024-04-28T23:59:59Z",
        commissionMin: 15,
        commissionMax: 22,
        commissionNote: "Adult content creators only",
        exclusives: ["Product only on TikTok Shop"],
        status: "Open",
        productsCount: 18,
        sampleQuantityAvg: 2
    },
    {
        id: "camp_027",
        seller: {
            name: "Vintage Clothing",
            code: "VC027",
            avatarUrl: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face",
            rating: 4.6
        },
        campaignType: "Targeted",
        campaignName: "Vintage & Retro Fashion",
        registrationStart: "2024-01-19T00:00:00Z",
        registrationEnd: "2024-02-19T23:59:59Z",
        campaignStart: "2024-02-20T00:00:00Z",
        campaignEnd: "2024-04-20T23:59:59Z",
        commissionMin: 18,
        commissionMax: 25,
        commissionNote: "Fashion & lifestyle influencers",
        exclusives: ["Bundling"],
        status: "Open",
        productsCount: 30,
        sampleQuantityAvg: 3
    },
    {
        id: "camp_028",
        seller: {
            name: "Digital Art",
            code: "DA028",
            avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face",
            rating: 4.4
        },
        campaignType: "Targeted",
        campaignName: "Digital Art & Templates",
        registrationStart: "2024-02-02T00:00:00Z",
        registrationEnd: "2024-03-02T23:59:59Z",
        campaignStart: "2024-03-03T00:00:00Z",
        campaignEnd: "2024-05-03T23:59:59Z",
        commissionMin: 25,
        commissionMax: 35,
        commissionNote: "Digital products - high margins",
        exclusives: ["Product only on TikTok Shop"],
        status: "Upcoming",
        productsCount: 12,
        sampleQuantityAvg: 0
    },
    {
        id: "camp_029",
        seller: {
            name: "Garden Seeds",
            code: "GS029",
            avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
            rating: 4.5
        },
        campaignType: "Open to all",
        campaignName: "Garden Seeds & Plants",
        registrationStart: "2024-01-17T00:00:00Z",
        registrationEnd: "2024-02-02T23:59:59Z",
        campaignStart: "2024-02-03T00:00:00Z",
        campaignEnd: "2024-04-03T23:59:59Z",
        commissionMin: 8,
        commissionMax: 14,
        commissionNote: "vs. open collab 10%",
        exclusives: [],
        status: "Open",
        productsCount: 28,
        sampleQuantityAvg: 2
    },
    {
        id: "camp_030",
        seller: {
            name: "Tech Repair",
            code: "TR030",
            avatarUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=40&h=40&fit=crop&crop=face",
            rating: 4.7
        },
        campaignType: "Open to all",
        campaignName: "Tech Repair & Maintenance",
        registrationStart: "2024-01-02T00:00:00Z",
        registrationEnd: "2024-01-17T23:59:59Z",
        campaignStart: "2024-01-18T00:00:00Z",
        campaignEnd: "2024-03-18T23:59:59Z",
        commissionMin: 10,
        commissionMax: 16,
        commissionNote: "vs. open collab 12%",
        exclusives: ["Discount"],
        status: "Closed",
        productsCount: 42,
        sampleQuantityAvg: 1
    }
];

// Mock campaign detail with comprehensive information
export function mockCampaignDetail(id) {
    const campaign = mockSellerCampaigns.find(c => c.id === id);
    if (!campaign) return null;

    return {
        ...campaign,
        shopInfo: {
            name: campaign.seller.name,
            code: campaign.seller.code,
            email: `${campaign.seller.code.toLowerCase()}@example.com`,
            whatsapp: "+1-555-0123",
            phone: "+1-555-0124"
        },
        campaignInfo: {
            objective: "Increase brand awareness and drive sales through influencer partnerships",
            description: "This campaign focuses on promoting our latest collection through authentic content creation. We're looking for creators who can showcase our products in creative and engaging ways.",
            registrationStart: campaign.registrationStart,
            registrationEnd: campaign.registrationEnd,
            campaignStart: campaign.campaignStart,
            campaignEnd: campaign.campaignEnd,
            registrationType: campaign.campaignType,
            exclusives: campaign.exclusives
        },
        products: [
            {
                id: "prod_001",
                thumb: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=60&h=60&fit=crop",
                title: "Wireless Bluetooth Headphones",
                skuId: "SKU-001",
                commissionPercent: 12,
                sampleQty: 2
            },
            {
                id: "prod_002",
                thumb: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=60&h=60&fit=crop",
                title: "Smart Watch Series 5",
                skuId: "SKU-002",
                commissionPercent: 15,
                sampleQty: 1
            },
            {
                id: "prod_003",
                thumb: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=60&h=60&fit=crop",
                title: "Portable Charger 10000mAh",
                skuId: "SKU-003",
                commissionPercent: 10,
                sampleQty: 3
            },
            {
                id: "prod_004",
                thumb: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=60&h=60&fit=crop",
                title: "USB-C Cable Set",
                skuId: "SKU-004",
                commissionPercent: 8,
                sampleQty: 5
            },
            {
                id: "prod_005",
                thumb: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=60&h=60&fit=crop",
                title: "Wireless Mouse",
                skuId: "SKU-005",
                commissionPercent: 12,
                sampleQty: 2
            },
            {
                id: "prod_006",
                thumb: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=60&h=60&fit=crop",
                title: "Mechanical Keyboard",
                skuId: "SKU-006",
                commissionPercent: 18,
                sampleQty: 1
            },
            {
                id: "prod_007",
                thumb: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=60&h=60&fit=crop",
                title: "Gaming Mouse Pad",
                skuId: "SKU-007",
                commissionPercent: 6,
                sampleQty: 4
            },
            {
                id: "prod_008",
                thumb: "https://images.unsplash.com/photo-1541807084-5c3b6b5b79b7?w=60&h=60&fit=crop",
                title: "Laptop Stand",
                skuId: "SKU-008",
                commissionPercent: 14,
                sampleQty: 2
            },
            {
                id: "prod_009",
                thumb: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=60&h=60&fit=crop",
                title: "Webcam HD 1080p",
                skuId: "SKU-009",
                commissionPercent: 16,
                sampleQty: 1
            },
            {
                id: "prod_010",
                thumb: "https://images.unsplash.com/photo-1593642634315-48f5414c3ad9?w=60&h=60&fit=crop",
                title: "Microphone USB",
                skuId: "SKU-010",
                commissionPercent: 13,
                sampleQty: 2
            }
        ],
        creatorPrefs: {
            category: "Technology & Gadgets",
            ageRanges: ["18-24", "25-34", "35-44"],
            followerSizes: ["10K-50K", "50K-100K", "100K-500K"],
            contentFormat: "Video content preferred",
            contentStyle: "Educational, Review, Unboxing",
            notes: "Creators should have experience with tech products and be able to explain features clearly."
        },
        joinDeadline: "2025-08-15T23:59:59Z"
    };
} 