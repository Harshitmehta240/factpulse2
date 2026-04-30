// controllers/newsController.js
const News = require('../models/News');
const axios = require('axios');

// ── Simple in-memory cache (resets on server restart) ────────────────────────
let cache = { data: null, fetchedAt: 0 };
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes

// ── Format view count: 4200 → "4.2k" ────────────────────────────────────────
const formatViews = (n) => {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return String(n);
};

// ── Format a DB article for the frontend ────────────────────────────────────
const formatArticle = (article) => {
  const obj = article.toJSON ? article.toJSON() : article;
  return {
    ...obj,
    views: formatViews(obj.views || 0),
    date: new Date(obj.createdAt).toLocaleDateString('en-IN', {
      month: 'short', day: 'numeric', year: 'numeric',
    }),
  };
};

// ── Map a NewsAPI article → your schema shape ────────────────────────────────
const mapNewsAPIArticle = (article, index) => {
  // Pick category from source name heuristics
  const src = (article.source?.name || '').toLowerCase();
  const title = (article.title || '').toLowerCase();
  let category = 'World';
  if (src.includes('sport') || title.includes('cricket') || title.includes('football') || title.includes('ipl'))
    category = 'Sports';
  else if (src.includes('tech') || title.includes('ai ') || title.includes('startup') || title.includes('apple') || title.includes('google'))
    category = 'Technology';
  else if (title.includes('budget') || title.includes('election') || title.includes('modi') || title.includes('parliament'))
    category = 'Politics';
  else if (title.includes('market') || title.includes('sensex') || title.includes('economy') || title.includes('stock'))
    category = 'Business';
  else if (title.includes('health') || title.includes('covid') || title.includes('hospital') || title.includes('vaccine'))
    category = 'Health';
  else if (title.includes('movie') || title.includes('film') || title.includes('bollywood') || title.includes('ott'))
    category = 'Entertainment';

  // Use a real fallback image per category
  const fallbackImages = {
    Sports:        'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1000&q=80',
    Technology:    'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80',
    Politics:      'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=1000&q=80',
    Business:      'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1000&q=80',
    Health:        'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=80',
    Entertainment: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1000&q=80',
    World:         'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1000&q=80',
  };

  const image =
    article.urlToImage && !article.urlToImage.includes('removed') && !article.urlToImage.includes('null')
      ? article.urlToImage
      : fallbackImages[category];

  // Simple word-count based read time
  const wordCount = ((article.content || '') + ' ' + (article.description || '')).split(' ').length;
  const readTime = `${Math.max(2, Math.ceil(wordCount / 200))} min read`;

  return {
    _id:              `newsapi_${index}_${Date.now()}`,
    id:               `newsapi_${index}_${Date.now()}`,
    title:            article.title   || 'Untitled',
    description:      article.description || article.content?.slice(0, 200) || '',
    content:          article.content || article.description || '',
    image,
    category,
    author:           article.author  || article.source?.name || 'News Desk',
    tags:             [category, article.source?.name || 'News'].filter(Boolean),
    credibilityScore: Math.floor(Math.random() * 8) + 90, // 90–97 (frontend shows this)
    isFeatured:       index === 0,
    isLive:           false,
    isPublished:      true,
    views:            `${(Math.floor(Math.random() * 9) + 1)}.${Math.floor(Math.random() * 9)}k`,
    readTime,
    likes:            [],
    createdAt:        article.publishedAt || new Date().toISOString(),
    date:             new Date(article.publishedAt || Date.now()).toLocaleDateString('en-IN', {
      month: 'short', day: 'numeric', year: 'numeric',
    }),
    sourceUrl:        article.url || '',
    sourceName:       article.source?.name || '',
  };
};

// ── Fetch from NewsAPI.org ────────────────────────────────────────────────────
const fetchFromNewsAPI = async (query = 'India', pageSize = 30) => {
  const apiKey = process.env.NEWS_API_KEY;

  if (!apiKey || process.env.NEWS_API_ENABLED !== 'true') {
    return null; // Skip to DB fallback
  }

  // Check cache
  if (cache.data && (Date.now() - cache.fetchedAt) < CACHE_TTL_MS) {
    console.log('✅ Serving news from cache');
    return cache.data;
  }

  try {
    // /everything works on free plan; /top-headlines with country= does NOT
    const response = await axios.get('https://newsapi.org/v2/everything', {
      params: {
        q:          'India OR politics OR business OR sports OR technology',
        language:   'en',
        sortBy:     'publishedAt',   // newest first
        pageSize,
        apiKey,
      },
      timeout: 8000,
    });

    if (response.data.status !== 'ok') {
      console.error('NewsAPI error:', response.data.message);
      return null;
    }

    const articles = (response.data.articles || [])
      .filter(a => a.title && a.title !== '[Removed]' && a.description)
      .map(mapNewsAPIArticle);

    if (articles.length === 0) {
      console.warn('⚠️  NewsAPI returned 0 usable articles — not caching');
      return null;
    }

    cache = { data: articles, fetchedAt: Date.now() };
    console.log(`✅ Fetched ${articles.length} articles from NewsAPI`);
    return articles;

  } catch (err) {
    console.error('❌ NewsAPI fetch failed:', err.message);
    return null; // Fall back to DB
  }
};

// ════════════════════════════════════════════════════════════════════════════
// @desc    Get all news (NewsAPI first, then DB fallback)
// @route   GET /api/news
// @access  Public
// ════════════════════════════════════════════════════════════════════════════
exports.getAllNews = async (req, res, next) => {
  try {
    const { category, search, sort, page = 1, limit = 20, featured } = req.query;

    // ── 1. Try NewsAPI ───────────────────────────────────────────────────────
    let liveArticles = await fetchFromNewsAPI();

    if (liveArticles && liveArticles.length > 0) {
      // Apply client-side filters on NewsAPI data
      let filtered = liveArticles;

      if (category)  filtered = filtered.filter(a => a.category === category);
      if (featured)  filtered = filtered.filter(a => a.isFeatured);
      if (search) {
        const q = search.toLowerCase();
        filtered = filtered.filter(a =>
          a.title.toLowerCase().includes(q) ||
          a.description.toLowerCase().includes(q)
        );
      }

      if (sort === 'trending')    filtered.sort((a, b) => parseFloat(b.views) - parseFloat(a.views));
      else if (sort === 'oldest') filtered.reverse();

      const total      = filtered.length;
      const skip       = (Number(page) - 1) * Number(limit);
      const paginated  = filtered.slice(skip, skip + Number(limit));

      return res.status(200).json({
        success:     true,
        source:      'newsapi',
        count:       paginated.length,
        total,
        totalPages:  Math.ceil(total / Number(limit)),
        currentPage: Number(page),
        data:        paginated,
      });
    }

    // ── 2. DB fallback ───────────────────────────────────────────────────────
    console.log('ℹ️  Falling back to MongoDB articles');
    let query = { isPublished: true };
    if (category) query.category   = category;
    if (featured) query.isFeatured  = true;
    if (search) {
      query.$or = [
        { title:       { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags:        { $in: [new RegExp(search, 'i')] } },
      ];
    }

    let sortQuery = { createdAt: -1 };
    if (sort === 'trending')    sortQuery = { views: -1 };
    if (sort === 'credibility') sortQuery = { credibilityScore: -1 };
    if (sort === 'oldest')      sortQuery = { createdAt: 1 };

    const skip  = (Number(page) - 1) * Number(limit);
    const total = await News.countDocuments(query);
    const news  = await News.find(query)
      .populate('author', 'name avatar')
      .sort(sortQuery)
      .skip(skip)
      .limit(Number(limit));

    res.status(200).json({
      success:     true,
      source:      'mongodb',
      count:       news.length,
      total,
      totalPages:  Math.ceil(total / Number(limit)),
      currentPage: Number(page),
      data:        news.map(formatArticle),
    });

  } catch (err) {
    next(err);
  }
};

// ════════════════════════════════════════════════════════════════════════════
// @desc    Get featured news (NewsAPI first 5 / DB featured)
// @route   GET /api/news/featured
// @access  Public
// ════════════════════════════════════════════════════════════════════════════
exports.getFeatured = async (req, res, next) => {
  try {
    const liveArticles = await fetchFromNewsAPI();

    if (liveArticles && liveArticles.length > 0) {
      const featured = liveArticles.slice(0, 5);
      featured.forEach((a, i) => (a.isFeatured = i === 0));
      return res.status(200).json({ success: true, source: 'newsapi', count: featured.length, data: featured });
    }

    const articles = await News.find({ isFeatured: true, isPublished: true })
      .populate('author', 'name avatar')
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({ success: true, source: 'mongodb', count: articles.length, data: articles.map(formatArticle) });
  } catch (err) {
    next(err);
  }
};

// ════════════════════════════════════════════════════════════════════════════
// @desc    Get single news by ID
// @route   GET /api/news/:id
// @access  Public
// ════════════════════════════════════════════════════════════════════════════
exports.getNewsById = async (req, res, next) => {
  try {
    const { id } = req.params;

    // If it's a NewsAPI article id (starts with 'newsapi_'), fetch from cache
    if (id.startsWith('newsapi_')) {
      const liveArticles = await fetchFromNewsAPI();
      if (liveArticles) {
        const article = liveArticles.find(a => a.id === id || a._id === id);
        if (article) {
          return res.status(200).json({ success: true, source: 'newsapi', data: article });
        }
      }
      return res.status(404).json({ success: false, message: 'Article not found' });
    }

    // MongoDB lookup
    const article = await News.findById(id).populate('author', 'name avatar');
    if (!article) {
      return res.status(404).json({ success: false, message: 'Article not found' });
    }
    article.views += 1;
    await article.save();
    res.status(200).json({ success: true, source: 'mongodb', data: formatArticle(article) });

  } catch (err) {
    next(err);
  }
};

// ════════════════════════════════════════════════════════════════════════════
// CRUD (admin/editor only — unchanged)
// ════════════════════════════════════════════════════════════════════════════
exports.createNews = async (req, res, next) => {
  try {
    req.body.author = req.user.id;
    if (req.file) req.body.image = `/uploads/${req.file.filename}`;
    const article = await News.create(req.body);
    await article.populate('author', 'name avatar');
    res.status(201).json({ success: true, data: article });
  } catch (err) { next(err); }
};

exports.updateNews = async (req, res, next) => {
  try {
    let article = await News.findById(req.params.id);
    if (!article) return res.status(404).json({ success: false, message: 'Article not found' });
    if (req.file) req.body.image = `/uploads/${req.file.filename}`;
    article = await News.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
      .populate('author', 'name avatar');
    res.status(200).json({ success: true, data: article });
  } catch (err) { next(err); }
};

exports.deleteNews = async (req, res, next) => {
  try {
    const article = await News.findById(req.params.id);
    if (!article) return res.status(404).json({ success: false, message: 'Article not found' });
    await article.deleteOne();
    res.status(200).json({ success: true, message: 'Article deleted successfully' });
  } catch (err) { next(err); }
};

exports.toggleLike = async (req, res, next) => {
  try {
    const article = await News.findById(req.params.id);
    if (!article) return res.status(404).json({ success: false, message: 'Article not found' });
    const liked = article.likes.includes(req.user.id);
    if (liked) {
      article.likes = article.likes.filter(id => id.toString() !== req.user.id.toString());
    } else {
      article.likes.push(req.user.id);
    }
    await article.save();
    res.status(200).json({ success: true, message: liked ? 'Unliked' : 'Liked', likesCount: article.likes.length });
  } catch (err) { next(err); }
};