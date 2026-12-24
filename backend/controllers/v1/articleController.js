const fs = require("fs");
const path = require("path");

const articleModel = require("../../models/article");
const { updateArticleValidator } = require("../../validators/v1/article");
const { updateWithMedia } = require("../../util/editMedia");

exports.create = async (req, res, next) => {
  try {
    const { title, description, body, shortName, categoryID } = req.body;
    const cover = req.file;

    await articleModel.validation({ ...req.body, cover }).catch((err) => {
      err.statusCode = 400;
      throw err;
    });

    const duplicatedShortname = await articleModel.findOne({ shortName });
    if (duplicatedShortname) {
      return res.status(401).json({ message: "duplicated short name" });
    }

    const article = await articleModel.create({
      title,
      description,
      shortName,
      body,
      creator: req.user._id,
      categoryID,
      cover: req.file.filename,
      publish: 1,
    });

    const populatedArticle = await article.populate("creator", "-password");

    return res.status(201).json(populatedArticle);
  } catch (error) {
    next(error);
  }
};

exports.update = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description, body, shortName, categoryID, publish, cover } =
      await updateArticleValidator.validate({ ...req.body, id, cover: req.file }, { abortEarly: false }).catch(error => {
        error.statusCode = 400;
        throw error;
      });

    const article = await updateWithMedia(
      articleModel, id, { title, description, body, shortName, categoryID, publish }, "cover", cover
    );
    if (!article) return res.status(404).json({ message: "Article Not Found!" });
    return res.json(await article.populate("creator", "-password"));
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: "نام کوتاه مقاله تکراری است." });
    next(error);
  }
};

exports.saveDraft = async (req, res, next) => {
  try {
    const { title, description, body, shortName, categoryID } = req.body;

    const duplicatedShortname = await articleModel.findOne({ shortName });
    if (duplicatedShortname) {
      return res.status(401).json({ message: "duplicated short name" });
    }
    
    const cover = req.file;
    await articleModel.validation({ ...req.body, cover }).catch((err) => {
      err.statusCode = 400;
      throw err;
    });

    const article = await articleModel.create({
      title,
      description,
      shortName,
      body,
      creator: req.user._id,
      categoryID,
      cover: req.file.filename,
      publish: 0,
    });

    const draftedArticle = await article.populate("creator", "-password");

    return res.status(201).json(draftedArticle);
  } catch (error) {
    next(error);
  }
};

exports.getAll = async (req, res, next) => {
  try {
    const articles = await articleModel
      .find()
      .populate("creator", "-password")
      .sort({ _id: -1 });

    if (articles.length === 0) {
      return res.status(404).json({ message: "No Article Available!" });
    }

    return res.json(articles);
  } catch (error) {
    next(error);
  }
};

exports.getOne = async (req, res, next) => {
  try {
    const article = await articleModel
      .findOne({ shortName: req.params.shortName })
      .populate("categoryID")
      .populate("creator", "-password")
      .lean();

    if (!article) {
      return res.status(404).json({ message: "Article Not Found!" });
    }

    res.json(article);
  } catch (error) {
    next(error);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const deletedArticle = await articleModel.findOneAndRemove({
      _id: req.params.id,
    });
    if (!deletedArticle) {
      return res.status(404).json({ message: "Article Not Found!" });
    }

    const imgPath = path.join(
      __dirname,
      "..",
      "..",
      "public",
      "courses",
      "covers",
      deletedArticle.cover
    );
    fs.unlink(imgPath, async (err) => {
      if (err) {
        console.log(err);
      }
    });

    return res.json(deletedArticle);
  } catch (error) {
    next(error);
  }
};
