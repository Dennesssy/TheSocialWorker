export interface WorkflowTemplate {
  id: string;
  name: string;
  description: string;
  category: 'content-creation' | 'social-media' | 'analytics' | 'engagement' | 'productivity';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime: string;
  platforms: string[];
  tags: string[];
  n8nWorkflow: any;
  benefits: string[];
  useCase: string;
  requirements: string[];
}

export const workflowTemplates: WorkflowTemplate[] = [
  {
    id: 'youtube-to-social',
    name: 'YouTube to Multi-Platform Publisher',
    description: 'Automatically share your YouTube videos across Instagram, Twitter, LinkedIn, and TikTok with customized captions for each platform.',
    category: 'social-media',
    difficulty: 'beginner',
    estimatedTime: '15 minutes',
    platforms: ['YouTube', 'Instagram', 'Twitter', 'LinkedIn', 'TikTok'],
    tags: ['cross-posting', 'automation', 'youtube', 'social-media'],
    benefits: [
      'Save 2+ hours per video upload',
      'Increase reach across platforms',
      'Consistent posting schedule',
      'Platform-specific optimizations'
    ],
    useCase: 'Perfect for YouTubers who want to maximize their content reach without manual posting',
    requirements: ['YouTube API access', 'Social media platform APIs', 'Content calendar'],
    n8nWorkflow: {
      "meta": {
        "instanceId": "workflow-template-youtube-multi"
      },
      "nodes": [
        {
          "parameters": {
            "pollTimes": {
              "item": [
                {
                  "mode": "everyMinute",
                  "minute": 5
                }
              ]
            },
            "channelId": "={{ $vars.YOUTUBE_CHANNEL_ID }}",
            "maxResults": 1,
            "order": "date"
          },
          "id": "youtube-trigger",
          "name": "YouTube Trigger",
          "type": "n8n-nodes-base.youtubeTrigger",
          "typeVersion": 1,
          "position": [240, 300]
        },
        {
          "parameters": {
            "operation": "create",
            "text": "🎥 New video just dropped! {{ $json.snippet.title }}\n\n{{ $json.snippet.description }}\n\nWatch here: https://youtube.com/watch?v={{ $json.id.videoId }}\n\n#YouTube #Content #Creator",
            "additionalFields": {}
          },
          "id": "twitter-post",
          "name": "Post to Twitter",
          "type": "n8n-nodes-base.twitter",
          "typeVersion": 1,
          "position": [460, 200]
        },
        {
          "parameters": {
            "operation": "uploadMedia",
            "binaryData": true,
            "caption": "New video is live! 🔥\n\n{{ $json.snippet.title }}\n\nLink in bio to watch the full video!\n\n#content #creator #youtube",
            "additionalFields": {}
          },
          "id": "instagram-post",
          "name": "Post to Instagram",
          "type": "n8n-nodes-base.instagram",
          "typeVersion": 1,
          "position": [460, 320]
        },
        {
          "parameters": {
            "operation": "create",
            "text": "🎬 Just published: {{ $json.snippet.title }}\n\n{{ $json.snippet.description }}\n\nThoughts? Let me know in the comments!\n\n🔗 https://youtube.com/watch?v={{ $json.id.videoId }}",
            "additionalFields": {}
          },
          "id": "linkedin-post",
          "name": "Post to LinkedIn",
          "type": "n8n-nodes-base.linkedIn",
          "typeVersion": 1,
          "position": [460, 440]
        },
        {
          "parameters": {
            "operation": "create",
            "videoUrl": "https://youtube.com/watch?v={{ $json.id.videoId }}",
            "description": "{{ $json.snippet.title }} #fyp #content",
            "additionalFields": {}
          },
          "id": "tiktok-post",
          "name": "Post to TikTok",
          "type": "n8n-nodes-base.tiktok",
          "typeVersion": 1,
          "position": [460, 560]
        }
      ],
      "connections": {
        "YouTube Trigger": {
          "main": [
            [
              {
                "node": "Post to Twitter",
                "type": "main",
                "index": 0
              },
              {
                "node": "Post to Instagram",
                "type": "main",
                "index": 0
              },
              {
                "node": "Post to LinkedIn",
                "type": "main",
                "index": 0
              },
              {
                "node": "Post to TikTok",
                "type": "main",
                "index": 0
              }
            ]
          ]
        }
      }
    }
  },
  {
    id: 'engagement-monitor',
    name: 'Smart Engagement Monitor',
    description: 'Monitor comments, mentions, and DMs across all platforms. Get notifications for important interactions and auto-respond to common questions.',
    category: 'engagement',
    difficulty: 'intermediate',
    estimatedTime: '30 minutes',
    platforms: ['YouTube', 'Instagram', 'Twitter', 'TikTok', 'Discord'],
    tags: ['engagement', 'monitoring', 'notifications', 'auto-response'],
    benefits: [
      'Never miss important comments',
      'Faster response times',
      'Automated FAQ responses',
      'Better community management'
    ],
    useCase: 'Essential for creators who want to stay connected with their audience without constant manual monitoring',
    requirements: ['Platform APIs', 'Notification service', 'Response templates'],
    n8nWorkflow: {
      "meta": {
        "instanceId": "workflow-template-engagement-monitor"
      },
      "nodes": [
        {
          "parameters": {
            "pollTimes": {
              "item": [
                {
                  "mode": "everyMinute",
                  "minute": 2
                }
              ]
            },
            "channelId": "={{ $vars.YOUTUBE_CHANNEL_ID }}",
            "videoId": "latest"
          },
          "id": "youtube-comments",
          "name": "YouTube Comments Monitor",
          "type": "n8n-nodes-base.youtubeCommentsTrigger",
          "typeVersion": 1,
          "position": [240, 200]
        },
        {
          "parameters": {
            "conditions": {
              "string": [
                {
                  "value1": "={{ $json.snippet.textDisplay.toLowerCase() }}",
                  "operation": "contains",
                  "value2": "question"
                }
              ]
            }
          },
          "id": "filter-questions",
          "name": "Filter Questions",
          "type": "n8n-nodes-base.if",
          "typeVersion": 1,
          "position": [460, 200]
        },
        {
          "parameters": {
            "operation": "sendMessage",
            "channel": "={{ $vars.DISCORD_CHANNEL_ID }}",
            "text": "🔔 New question on YouTube!\n\n**Comment:** {{ $json.snippet.textDisplay }}\n**Video:** {{ $json.snippet.videoTitle }}\n**From:** {{ $json.snippet.authorDisplayName }}\n\n[Reply here]({{ $json.snippet.videoUrl }})"
          },
          "id": "discord-notification",
          "name": "Send Discord Alert",
          "type": "n8n-nodes-base.discord",
          "typeVersion": 1,
          "position": [680, 200]
        },
        {
          "parameters": {
            "operation": "reply",
            "commentId": "={{ $json.id }}",
            "text": "Thanks for watching! I'll get back to you soon. In the meantime, check out my FAQ in the description! 👍"
          },
          "id": "auto-reply",
          "name": "Auto Reply",
          "type": "n8n-nodes-base.youtubeComments",
          "typeVersion": 1,
          "position": [680, 320]
        }
      ],
      "connections": {
        "YouTube Comments Monitor": {
          "main": [
            [
              {
                "node": "Filter Questions",
                "type": "main",
                "index": 0
              }
            ]
          ]
        },
        "Filter Questions": {
          "main": [
            [
              {
                "node": "Send Discord Alert",
                "type": "main",
                "index": 0
              },
              {
                "node": "Auto Reply",
                "type": "main",
                "index": 0
              }
            ]
          ]
        }
      }
    }
  },
  {
    id: 'content-ideas-generator',
    name: 'AI Content Ideas Generator',
    description: 'Generate trending content ideas based on your niche, analyze competitor content, and create content calendars automatically.',
    category: 'content-creation',
    difficulty: 'advanced',
    estimatedTime: '45 minutes',
    platforms: ['YouTube', 'Instagram', 'TikTok', 'Twitter'],
    tags: ['ai', 'content-planning', 'trends', 'calendar'],
    benefits: [
      'Never run out of content ideas',
      'Stay ahead of trends',
      'Competitor analysis insights',
      'Automated content calendar'
    ],
    useCase: 'Perfect for creators who struggle with consistent content ideation and want data-driven inspiration',
    requirements: ['OpenAI API', 'Google Trends API', 'Content calendar tool'],
    n8nWorkflow: {
      "meta": {
        "instanceId": "workflow-template-content-ideas"
      },
      "nodes": [
        {
          "parameters": {
            "rule": {
              "interval": [
                {
                  "triggerAtDay": 1,
                  "triggerAtHour": 9,
                  "triggerAtMinute": 0
                }
              ]
            }
          },
          "id": "weekly-trigger",
          "name": "Weekly Content Planning",
          "type": "n8n-nodes-base.cronTrigger",
          "typeVersion": 1,
          "position": [240, 300]
        },
        {
          "parameters": {
            "operation": "text",
            "options": {
              "temperature": 0.8,
              "maxTokens": 500
            },
            "prompt": "Generate 10 trending content ideas for a {{ $vars.CREATOR_NICHE }} content creator. Focus on:\n1. Current trends\n2. Audience engagement\n3. Platform-specific formats\n4. Educational value\n\nFormat as JSON with title, description, platform recommendations, and hashtags."
          },
          "id": "openai-generate",
          "name": "Generate Content Ideas",
          "type": "n8n-nodes-base.openAi",
          "typeVersion": 1,
          "position": [460, 300]
        },
        {
          "parameters": {
            "operation": "create",
            "calendar": "={{ $vars.GOOGLE_CALENDAR_ID }}",
            "title": "{{ $json.title }}",
            "description": "{{ $json.description }}\n\nPlatforms: {{ $json.platforms }}\nHashtags: {{ $json.hashtags }}",
            "start": "={{ $now.plus({days: $itemIndex * 2}) }}",
            "end": "={{ $now.plus({days: $itemIndex * 2, hours: 1}) }}"
          },
          "id": "calendar-event",
          "name": "Add to Calendar",
          "type": "n8n-nodes-base.googleCalendar",
          "typeVersion": 1,
          "position": [680, 300]
        },
        {
          "parameters": {
            "operation": "create",
            "title": "Content Idea: {{ $json.title }}",
            "body": "**Description:** {{ $json.description }}\n\n**Platforms:** {{ $json.platforms }}\n**Hashtags:** {{ $json.hashtags }}\n\n**Status:** Planned\n**Priority:** Medium",
            "labels": ["content-planning", "auto-generated"]
          },
          "id": "notion-page",
          "name": "Save to Notion",
          "type": "n8n-nodes-base.notion",
          "typeVersion": 1,
          "position": [680, 420]
        }
      ],
      "connections": {
        "Weekly Content Planning": {
          "main": [
            [
              {
                "node": "Generate Content Ideas",
                "type": "main",
                "index": 0
              }
            ]
          ]
        },
        "Generate Content Ideas": {
          "main": [
            [
              {
                "node": "Add to Calendar",
                "type": "main",
                "index": 0
              },
              {
                "node": "Save to Notion",
                "type": "main",
                "index": 0
              }
            ]
          ]
        }
      }
    }
  },
  {
    id: 'music-release-automation',
    name: 'Music Release Automation',
    description: 'Automatically promote new music releases across streaming platforms, social media, and notify your fanbase with custom announcements.',
    category: 'content-creation',
    difficulty: 'intermediate',
    estimatedTime: '35 minutes',
    platforms: ['Spotify', 'Apple Music', 'SoundCloud', 'Instagram', 'Twitter'],
    tags: ['music', 'releases', 'promotion', 'fanbase'],
    benefits: [
      'Coordinated release announcements',
      'Multi-platform promotion',
      'Fan engagement automation',
      'Streaming platform optimization'
    ],
    useCase: 'Essential for music producers and artists who want professional-level release campaigns',
    requirements: ['Spotify API', 'Music distribution service', 'Social media APIs'],
    n8nWorkflow: {
      "meta": {
        "instanceId": "workflow-template-music-release"
      },
      "nodes": [
        {
          "parameters": {
            "pollTimes": {
              "item": [
                {
                  "mode": "everyHour",
                  "hour": 1
                }
              ]
            },
            "artistId": "={{ $vars.SPOTIFY_ARTIST_ID }}"
          },
          "id": "spotify-new-release",
          "name": "Monitor New Releases",
          "type": "n8n-nodes-base.spotifyTrigger",
          "typeVersion": 1,
          "position": [240, 300]
        },
        {
          "parameters": {
            "operation": "create",
            "text": "🎵 NEW RELEASE ALERT! 🎵\n\n\"{{ $json.name }}\" is now live on all streaming platforms!\n\n🎧 Spotify: {{ $json.external_urls.spotify }}\n🍎 Apple Music: [Link]\n☁️ SoundCloud: [Link]\n\nStream it now and let me know what you think! 🔥\n\n#NewMusic #Release #Producer"
          },
          "id": "twitter-announce",
          "name": "Twitter Announcement",
          "type": "n8n-nodes-base.twitter",
          "typeVersion": 1,
          "position": [460, 200]
        },
        {
          "parameters": {
            "operation": "uploadMedia",
            "mediaUrl": "={{ $json.images[0].url }}",
            "caption": "🎶 \"{{ $json.name }}\" is OUT NOW!\n\nThis track means everything to me. Spent countless hours perfecting every detail.\n\nAvailable on all platforms - link in bio!\n\nWhat's your favorite part? Drop a comment! 👇\n\n#NewMusic #Producer #Release #Music"
          },
          "id": "instagram-post",
          "name": "Instagram Story & Post",
          "type": "n8n-nodes-base.instagram",
          "typeVersion": 1,
          "position": [460, 320]
        },
        {
          "parameters": {
            "operation": "sendMessage",
            "channel": "={{ $vars.DISCORD_FANBASE_CHANNEL }}",
            "text": "🎉 **NEW RELEASE NOTIFICATION** 🎉\n\n@everyone My latest track \"**{{ $json.name }}**\" just dropped!\n\n🎧 **Listen now:**\n• Spotify: {{ $json.external_urls.spotify }}\n• Apple Music: [Link]\n• SoundCloud: [Link]\n\nYour support means everything! Share it with your friends! 🙏\n\n*What should I work on next? Drop your suggestions below!*"
          },
          "id": "discord-fanbase",
          "name": "Notify Discord Fanbase",
          "type": "n8n-nodes-base.discord",
          "typeVersion": 1,
          "position": [460, 440]
        },
        {
          "parameters": {
            "operation": "create",
            "playlistId": "={{ $vars.LATEST_RELEASES_PLAYLIST }}",
            "trackUri": "={{ $json.uri }}"
          },
          "id": "add-to-playlist",
          "name": "Add to Latest Releases",
          "type": "n8n-nodes-base.spotify",
          "typeVersion": 1,
          "position": [680, 300]
        }
      ],
      "connections": {
        "Monitor New Releases": {
          "main": [
            [
              {
                "node": "Twitter Announcement",
                "type": "main",
                "index": 0
              },
              {
                "node": "Instagram Story & Post",
                "type": "main",
                "index": 0
              },
              {
                "node": "Notify Discord Fanbase",
                "type": "main",
                "index": 0
              },
              {
                "node": "Add to Latest Releases",
                "type": "main",
                "index": 0
              }
            ]
          ]
        }
      }
    }
  },
  {
    id: 'analytics-dashboard',
    name: 'Unified Analytics Dashboard',
    description: 'Collect analytics from all platforms and create automated reports with insights, growth metrics, and actionable recommendations.',
    category: 'analytics',
    difficulty: 'advanced',
    estimatedTime: '50 minutes',
    platforms: ['YouTube', 'Instagram', 'TikTok', 'Spotify', 'Twitter'],
    tags: ['analytics', 'reporting', 'insights', 'growth'],
    benefits: [
      'Unified view of all metrics',
      'Automated weekly reports',
      'Growth trend analysis',
      'Actionable insights'
    ],
    useCase: 'Perfect for creators who want data-driven decisions and professional analytics reporting',
    requirements: ['Platform analytics APIs', 'Google Sheets/Airtable', 'Email service'],
    n8nWorkflow: {
      "meta": {
        "instanceId": "workflow-template-analytics-dashboard"
      },
      "nodes": [
        {
          "parameters": {
            "rule": {
              "interval": [
                {
                  "triggerAtDay": 7,
                  "triggerAtHour": 10,
                  "triggerAtMinute": 0
                }
              ]
            }
          },
          "id": "weekly-report-trigger",
          "name": "Weekly Report Trigger",
          "type": "n8n-nodes-base.cronTrigger",
          "typeVersion": 1,
          "position": [240, 300]
        },
        {
          "parameters": {
            "operation": "getChannelStatistics",
            "channelId": "={{ $vars.YOUTUBE_CHANNEL_ID }}"
          },
          "id": "youtube-analytics",
          "name": "YouTube Analytics",
          "type": "n8n-nodes-base.youtubeAnalytics",
          "typeVersion": 1,
          "position": [460, 200]
        },
        {
          "parameters": {
            "operation": "getAccountInsights",
            "accountId": "={{ $vars.INSTAGRAM_ACCOUNT_ID }}"
          },
          "id": "instagram-analytics",
          "name": "Instagram Analytics",
          "type": "n8n-nodes-base.instagramAnalytics",
          "typeVersion": 1,
          "position": [460, 320]
        },
        {
          "parameters": {
            "operation": "getArtistStats",
            "artistId": "={{ $vars.SPOTIFY_ARTIST_ID }}"
          },
          "id": "spotify-analytics",
          "name": "Spotify Analytics",
          "type": "n8n-nodes-base.spotifyAnalytics",
          "typeVersion": 1,
          "position": [460, 440]
        },
        {
          "parameters": {
            "operation": "appendRow",
            "sheetId": "={{ $vars.ANALYTICS_SHEET_ID }}",
            "values": {
              "Date": "={{ $now.toISODate() }}",
              "YouTube Subscribers": "={{ $('YouTube Analytics').item.json.subscriberCount }}",
              "YouTube Views": "={{ $('YouTube Analytics').item.json.viewCount }}",
              "Instagram Followers": "={{ $('Instagram Analytics').item.json.follower_count }}",
              "Instagram Reach": "={{ $('Instagram Analytics').item.json.reach }}",
              "Spotify Monthly Listeners": "={{ $('Spotify Analytics').item.json.monthly_listeners }}",
              "Spotify Streams": "={{ $('Spotify Analytics').item.json.total_streams }}"
            }
          },
          "id": "update-spreadsheet",
          "name": "Update Analytics Sheet",
          "type": "n8n-nodes-base.googleSheets",
          "typeVersion": 1,
          "position": [680, 300]
        },
        {
          "parameters": {
            "operation": "send",
            "to": "={{ $vars.CREATOR_EMAIL }}",
            "subject": "📊 Weekly Analytics Report - {{ $now.toFormat('MMM dd, yyyy') }}",
            "html": "<h2>Your Weekly Performance Report</h2>\n\n<h3>🎥 YouTube</h3>\n<p>Subscribers: {{ $('YouTube Analytics').item.json.subscriberCount }} (+{{ $('YouTube Analytics').item.json.subscriberGrowth }})</p>\n<p>Total Views: {{ $('YouTube Analytics').item.json.viewCount }}</p>\n\n<h3>📸 Instagram</h3>\n<p>Followers: {{ $('Instagram Analytics').item.json.follower_count }}</p>\n<p>Reach: {{ $('Instagram Analytics').item.json.reach }}</p>\n\n<h3>🎵 Spotify</h3>\n<p>Monthly Listeners: {{ $('Spotify Analytics').item.json.monthly_listeners }}</p>\n<p>Total Streams: {{ $('Spotify Analytics').item.json.total_streams }}</p>\n\n<p><strong>Keep up the great work! 🚀</strong></p>"
          },
          "id": "email-report",
          "name": "Send Email Report",
          "type": "n8n-nodes-base.emailSend",
          "typeVersion": 1,
          "position": [680, 420]
        }
      ],
      "connections": {
        "Weekly Report Trigger": {
          "main": [
            [
              {
                "node": "YouTube Analytics",
                "type": "main",
                "index": 0
              },
              {
                "node": "Instagram Analytics",
                "type": "main",
                "index": 0
              },
              {
                "node": "Spotify Analytics",
                "type": "main",
                "index": 0
              }
            ]
          ]
        },
        "YouTube Analytics": {
          "main": [
            [
              {
                "node": "Update Analytics Sheet",
                "type": "main",
                "index": 0
              }
            ]
          ]
        },
        "Instagram Analytics": {
          "main": [
            [
              {
                "node": "Update Analytics Sheet",
                "type": "main",
                "index": 0
              }
            ]
          ]
        },
        "Spotify Analytics": {
          "main": [
            [
              {
                "node": "Update Analytics Sheet",
                "type": "main",
                "index": 0
              },
              {
                "node": "Send Email Report",
                "type": "main",
                "index": 0
              }
            ]
          ]
        }
      }
    }
  },
  {
    id: 'audience-growth-automation',
    name: 'Audience Growth Automation',
    description: 'Automatically engage with your target audience, follow relevant accounts, like posts in your niche, and track growth metrics.',
    category: 'engagement',
    difficulty: 'intermediate',
    estimatedTime: '40 minutes',
    platforms: ['Instagram', 'Twitter', 'TikTok', 'YouTube'],
    tags: ['growth', 'engagement', 'automation', 'audience'],
    benefits: [
      'Organic audience growth',
      'Targeted engagement',
      'Competitor audience analysis',
      'Growth tracking'
    ],
    useCase: 'Ideal for creators looking to grow their audience organically through strategic engagement',
    requirements: ['Social media APIs', 'Growth tracking tools', 'Target audience lists'],
    n8nWorkflow: {
      "meta": {
        "instanceId": "workflow-template-audience-growth"
      },
      "nodes": [
        {
          "parameters": {
            "rule": {
              "interval": [
                {
                  "triggerAtHour": 9,
                  "triggerAtMinute": 0
                },
                {
                  "triggerAtHour": 15,
                  "triggerAtMinute": 0
                },
                {
                  "triggerAtHour": 21,
                  "triggerAtMinute": 0
                }
              ]
            }
          },
          "id": "engagement-schedule",
          "name": "Daily Engagement Schedule",
          "type": "n8n-nodes-base.cronTrigger",
          "typeVersion": 1,
          "position": [240, 300]
        },
        {
          "parameters": {
            "operation": "searchPosts",
            "hashtag": "={{ $vars.TARGET_HASHTAGS.split(',').random() }}",
            "limit": 10
          },
          "id": "find-target-posts",
          "name": "Find Target Posts",
          "type": "n8n-nodes-base.instagram",
          "typeVersion": 1,
          "position": [460, 300]
        },
        {
          "parameters": {
            "operation": "likePost",
            "postId": "={{ $json.id }}"
          },
          "id": "like-posts",
          "name": "Like Relevant Posts",
          "type": "n8n-nodes-base.instagram",
          "typeVersion": 1,
          "position": [680, 200]
        },
        {
          "parameters": {
            "operation": "comment",
            "postId": "={{ $json.id }}",
            "comment": "{{ ['Amazing content! 🔥', 'Love this! 💯', 'Great work! 👏', 'This is so good! 🙌'].random() }}"
          },
          "id": "comment-on-posts",
          "name": "Comment on Posts",
          "type": "n8n-nodes-base.instagram",
          "typeVersion": 1,
          "position": [680, 320]
        },
        {
          "parameters": {
            "operation": "follow",
            "userId": "={{ $json.user.id }}"
          },
          "id": "follow-users",
          "name": "Follow Target Users",
          "type": "n8n-nodes-base.instagram",
          "typeVersion": 1,
          "position": [680, 440]
        },
        {
          "parameters": {
            "operation": "appendRow",
            "sheetId": "={{ $vars.GROWTH_TRACKING_SHEET }}",
            "values": {
              "Date": "={{ $now.toISODate() }}",
              "Action": "Engagement Session",
              "Posts Liked": "={{ $('Like Relevant Posts').itemMatching(0).length }}",
              "Comments Made": "={{ $('Comment on Posts').itemMatching(0).length }}",
              "Users Followed": "={{ $('Follow Target Users').itemMatching(0).length }}"
            }
          },
          "id": "track-engagement",
          "name": "Track Engagement",
          "type": "n8n-nodes-base.googleSheets",
          "typeVersion": 1,
          "position": [900, 300]
        }
      ],
      "connections": {
        "Daily Engagement Schedule": {
          "main": [
            [
              {
                "node": "Find Target Posts",
                "type": "main",
                "index": 0
              }
            ]
          ]
        },
        "Find Target Posts": {
          "main": [
            [
              {
                "node": "Like Relevant Posts",
                "type": "main",
                "index": 0
              },
              {
                "node": "Comment on Posts",
                "type": "main",
                "index": 0
              },
              {
                "node": "Follow Target Users",
                "type": "main",
                "index": 0
              }
            ]
          ]
        },
        "Follow Target Users": {
          "main": [
            [
              {
                "node": "Track Engagement",
                "type": "main",
                "index": 0
              }
            ]
          ]
        }
      }
    }
  }
];

export const getTemplatesByCategory = (category: string) => {
  return workflowTemplates.filter(template => template.category === category);
};

export const getTemplatesByDifficulty = (difficulty: string) => {
  return workflowTemplates.filter(template => template.difficulty === difficulty);
};

export const getTemplatesByPlatform = (platform: string) => {
  return workflowTemplates.filter(template => 
    template.platforms.some(p => p.toLowerCase().includes(platform.toLowerCase()))
  );
};

export const searchTemplates = (query: string) => {
  const searchTerm = query.toLowerCase();
  return workflowTemplates.filter(template => 
    template.name.toLowerCase().includes(searchTerm) ||
    template.description.toLowerCase().includes(searchTerm) ||
    template.tags.some(tag => tag.toLowerCase().includes(searchTerm)) ||
    template.platforms.some(platform => platform.toLowerCase().includes(searchTerm))
  );
};