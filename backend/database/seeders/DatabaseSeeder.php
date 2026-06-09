<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Message;
use App\Models\CollaborationRequest;
use App\Models\Document;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     *
     * @return void
     */
    public function run()
    {
        // 1. Seed Entrepreneurs
        $sarah = User::create([
            'name' => 'Sarah Johnson',
            'email' => 'sarah@techwave.io',
            'password' => Hash::make('password123'),
            'role' => 'entrepreneur',
            'avatarUrl' => 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg',
            'bio' => 'Serial entrepreneur with 10+ years of experience in SaaS and fintech.',
            'startupName' => 'TechWave AI',
            'pitchSummary' => 'AI-powered financial analytics platform helping SMBs make data-driven decisions.',
            'fundingNeeded' => '$1.5M',
            'industry' => 'FinTech',
            'location' => 'San Francisco, CA',
            'foundedYear' => 2021,
            'teamSize' => 12,
            'isOnline' => true,
        ]);

        $david = User::create([
            'name' => 'David Chen',
            'email' => 'david@greenlife.co',
            'password' => Hash::make('password123'),
            'role' => 'entrepreneur',
            'avatarUrl' => 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg',
            'bio' => 'Environmental scientist turned entrepreneur. Passionate about sustainable solutions.',
            'startupName' => 'GreenLife Solutions',
            'pitchSummary' => 'Biodegradable packaging alternatives for consumer goods and food industry.',
            'fundingNeeded' => '$2M',
            'industry' => 'CleanTech',
            'location' => 'Portland, OR',
            'foundedYear' => 2020,
            'teamSize' => 8,
            'isOnline' => false,
        ]);

        $maya = User::create([
            'name' => 'Maya Patel',
            'email' => 'maya@healthpulse.com',
            'password' => Hash::make('password123'),
            'role' => 'entrepreneur',
            'avatarUrl' => 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg',
            'bio' => 'Former healthcare professional with an MBA. Building tech to improve patient care.',
            'startupName' => 'HealthPulse',
            'pitchSummary' => 'Mobile platform connecting patients with mental health professionals in real-time.',
            'fundingNeeded' => '$800K',
            'industry' => 'HealthTech',
            'location' => 'Boston, MA',
            'foundedYear' => 2022,
            'teamSize' => 5,
            'isOnline' => true,
        ]);

        $james = User::create([
            'name' => 'James Wilson',
            'email' => 'james@urbanfarm.io',
            'password' => Hash::make('password123'),
            'role' => 'entrepreneur',
            'avatarUrl' => 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg',
            'bio' => 'Agricultural engineer focused on urban farming solutions and food security.',
            'startupName' => 'UrbanFarm',
            'pitchSummary' => 'IoT-enabled vertical farming systems for urban environments and food deserts.',
            'fundingNeeded' => '$3M',
            'industry' => 'AgTech',
            'location' => 'Chicago, IL',
            'foundedYear' => 2019,
            'teamSize' => 14,
            'isOnline' => false,
        ]);

        // 2. Seed Investors
        $michael = User::create([
            'name' => 'Michael Rodriguez',
            'email' => 'michael@vcinnovate.com',
            'password' => Hash::make('password123'),
            'role' => 'investor',
            'avatarUrl' => 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg',
            'bio' => 'Early-stage investor with focus on B2B SaaS and fintech. Previously founded and exited two startups.',
            'investmentInterests' => ['FinTech', 'SaaS', 'AI/ML'],
            'investmentStage' => ['Seed', 'Series A'],
            'portfolioCompanies' => ['PayStream', 'DataSense', 'CloudSecure'],
            'totalInvestments' => 12,
            'minimumInvestment' => '$250K',
            'maximumInvestment' => '$1.5M',
            'isOnline' => true,
        ]);

        $jennifer = User::create([
            'name' => 'Jennifer Lee',
            'email' => 'jennifer@impactvc.org',
            'password' => Hash::make('password123'),
            'role' => 'investor',
            'avatarUrl' => 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg',
            'bio' => 'Impact investor focused on climate tech, sustainable agriculture, and clean energy.',
            'investmentInterests' => ['CleanTech', 'AgTech', 'Sustainability'],
            'investmentStage' => ['Seed', 'Series A', 'Series B'],
            'portfolioCompanies' => ['SolarFlow', 'EcoPackage', 'CleanWater Solutions'],
            'totalInvestments' => 18,
            'minimumInvestment' => '$500K',
            'maximumInvestment' => '$3M',
            'isOnline' => false,
        ]);

        $robert = User::create([
            'name' => 'Robert Torres',
            'email' => 'robert@healthventures.com',
            'password' => Hash::make('password123'),
            'role' => 'investor',
            'avatarUrl' => 'https://images.pexels.com/photos/834863/pexels-photo-834863.jpeg',
            'bio' => 'Healthcare-focused investor with medical background. Looking for innovations in patient care and biotech.',
            'investmentInterests' => ['HealthTech', 'BioTech', 'Medical Devices'],
            'investmentStage' => ['Series A', 'Series B'],
            'portfolioCompanies' => ['MediTrack', 'BioGenics', 'Patient+'],
            'totalInvestments' => 9,
            'minimumInvestment' => '$1M',
            'maximumInvestment' => '$5M',
            'isOnline' => true,
        ]);

        // 3. Seed Messages
        // Sarah (e1) & Michael (i1)
        Message::create([
            'senderId' => $sarah->id,
            'receiverId' => $michael->id,
            'content' => 'Thanks for connecting. I\'d love to discuss how our AI platform can revolutionize financial analytics for SMBs.',
            'isRead' => true,
            'created_at' => '2023-08-15 10:15:00',
        ]);
        Message::create([
            'senderId' => $michael->id,
            'receiverId' => $sarah->id,
            'content' => 'I\'m interested in learning more about your tech stack and ML models. Are you available for a call this week?',
            'isRead' => true,
            'created_at' => '2023-08-15 10:30:00',
        ]);
        Message::create([
            'senderId' => $sarah->id,
            'receiverId' => $michael->id,
            'content' => 'Absolutely! I can walk you through our technology and current traction. How does Thursday at 2pm PT work?',
            'isRead' => true,
            'created_at' => '2023-08-15 10:45:00',
        ]);
        Message::create([
            'senderId' => $michael->id,
            'receiverId' => $sarah->id,
            'content' => 'Thursday works great. I\'ll send a calendar invite. Looking forward to it!',
            'isRead' => false,
            'created_at' => '2023-08-15 11:00:00',
        ]);

        // Maya (e3) & Jennifer (i2)
        Message::create([
            'senderId' => $jennifer->id,
            'receiverId' => $maya->id,
            'content' => 'I saw your pitch for HealthPulse and I\'m intrigued by your approach to mental healthcare accessibility.',
            'isRead' => true,
            'created_at' => '2023-08-16 09:00:00',
        ]);
        Message::create([
            'senderId' => $maya->id,
            'receiverId' => $jennifer->id,
            'content' => 'Thank you, Jennifer! Mental health services need to be more accessible, especially in underserved communities.',
            'isRead' => true,
            'created_at' => '2023-08-16 09:15:00',
        ]);
        Message::create([
            'senderId' => $jennifer->id,
            'receiverId' => $maya->id,
            'content' => 'I completely agree. Could you share more about your user acquisition strategy and current metrics?',
            'isRead' => false,
            'created_at' => '2023-08-16 09:30:00',
        ]);

        // David (e2) & Robert (i3)
        Message::create([
            'senderId' => $david->id,
            'receiverId' => $robert->id,
            'content' => 'Hello Robert, I noticed you invest in healthcare. While GreenLife is focused on sustainable packaging, we have some applications in medical supplies.',
            'isRead' => true,
            'created_at' => '2023-08-17 14:00:00',
        ]);
        Message::create([
            'senderId' => $robert->id,
            'receiverId' => $david->id,
            'content' => 'Interesting crossover, David. I\'d be interested in learning more about your biodegradable materials and how they could be used in healthcare.',
            'isRead' => true,
            'created_at' => '2023-08-17 15:30:00',
        ]);
        Message::create([
            'senderId' => $david->id,
            'receiverId' => $robert->id,
            'content' => 'Great! We\'ve been developing materials that can safely package medical devices while being eco-friendly. Our tests show 40% less environmental impact.',
            'isRead' => false,
            'created_at' => '2023-08-17 16:45:00',
        ]);

        // 4. Seed Collaboration Requests
        CollaborationRequest::create([
            'investorId' => $michael->id,
            'entrepreneurId' => $sarah->id,
            'message' => 'I\'d like to explore potential investment in TechWave AI. Your AI-driven financial analytics platform aligns well with my investment thesis.',
            'status' => 'pending',
            'created_at' => '2023-08-10 15:30:00',
        ]);

        CollaborationRequest::create([
            'investorId' => $jennifer->id,
            'entrepreneurId' => $sarah->id,
            'message' => 'Interested in discussing how TechWave AI can incorporate sustainable practices. Let\'s connect to explore potential collaboration.',
            'status' => 'accepted',
            'created_at' => '2023-08-05 11:45:00',
        ]);

        CollaborationRequest::create([
            'investorId' => $robert->id,
            'entrepreneurId' => $maya->id,
            'message' => 'Your HealthPulse platform addresses a critical need in mental healthcare. I\'d like to learn more about your traction and roadmap.',
            'status' => 'pending',
            'created_at' => '2023-08-12 09:20:00',
        ]);

        CollaborationRequest::create([
            'investorId' => $jennifer->id,
            'entrepreneurId' => $david->id,
            'message' => 'GreenLife\'s biodegradable packaging solutions align with my focus on sustainable investments. Let\'s discuss scaling possibilities.',
            'status' => 'accepted',
            'created_at' => '2023-07-28 14:15:00',
        ]);

        CollaborationRequest::create([
            'investorId' => $michael->id,
            'entrepreneurId' => $james->id,
            'message' => 'Your UrbanFarm concept is fascinating. I\'m interested in learning more about your IoT implementation and market validation.',
            'status' => 'rejected',
            'created_at' => '2023-08-03 16:50:00',
        ]);

        // 5. Seed Documents
        Document::create([
            'ownerId' => $sarah->id,
            'name' => 'Pitch_Deck_TechWave_2023.pdf',
            'type' => 'pdf',
            'size' => '2.4 MB',
            'shared' => true,
            'url' => '#',
        ]);

        Document::create([
            'ownerId' => $sarah->id,
            'name' => 'Financial_Projections.xlsx',
            'type' => 'excel',
            'size' => '1.1 MB',
            'shared' => false,
            'url' => '#',
        ]);

        Document::create([
            'ownerId' => $david->id,
            'name' => 'Packaging_Bio_Test_Results.pdf',
            'type' => 'pdf',
            'size' => '4.8 MB',
            'shared' => true,
            'url' => '#',
        ]);

        Document::create([
            'ownerId' => $michael->id,
            'name' => 'Investment_Thesis_2023.pdf',
            'type' => 'pdf',
            'size' => '850 KB',
            'shared' => true,
            'url' => '#',
        ]);
    }
}
