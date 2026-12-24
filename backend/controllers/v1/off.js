const offModel = require("../../models/off");
const courseModel = require("../../models/course");

exports.create = async (req, res, next) => {
  try {
    await offModel.createValidation(req.body).catch((err) => {
      err.statusCode = 400;
      throw err;
    });
    const { code, percent, course, max } = req.body;

    const newOff = await offModel.create({
      code,
      percent,
      course,
      max,
      uses: 0,
      creator: req.user._id,
    });

    return res.status(201).json(newOff);
  } catch (error) {
    next(error);
  }
};

exports.getAll = async (req, res, next) => {
  try {
    const allOffs = await offModel
      .find()
      .populate("creator", "-password")
      .lean();
    if (allOffs.length === 0) {
      return res.status(404).json({ message: "No Off Available!" });
    }
    const offs = [];

    allOffs.forEach((off) => {
      offs.push({
        ...off,
        creator: off.creator.name,
      });
    });

    res.json(offs);
  } catch (error) {
    next(error);
  }
};

exports.update = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { code, percent, course, max } = await offModel.createValidation(req.body).catch(error => {
      error.statusCode = 400;
      throw error;
    });
    if (!/^[0-9a-f]{24}$/i.test(id) || !/^[0-9a-f]{24}$/i.test(course) || !Number.isInteger(max)) {
      return res.status(400).json({ message: "شناسه یا تعداد دفعات استفاده معتبر نیست." });
    }
    if (!(await courseModel.exists({ _id: course }))) {
      return res.status(404).json({ message: "دوره پیدا نشد." });
    }

    const off = await offModel.findOneAndUpdate(
      { _id: id, uses: { $lte: max } },
      { code: code.trim(), percent, course, max },
      { new: true, runValidators: true }
    );
    if (off) return res.json(off);
    if (await offModel.exists({ _id: id })) {
      return res.status(409).json({ message: "حداکثر دفعات استفاده از تعداد استفاده‌شده کمتر است." });
    }
    return res.status(404).json({ message: "کد تخفیف پیدا نشد." });
  } catch (error) {
    if (error.name === "ValidationError") error.statusCode = 400;
    next(error);
  }
};

exports.getOne = async (req, res, next) => {
  try {
    const { code } = req.params;
    const { course } = req.body;
    await offModel.getOneValidation({ code, course }).catch((err) => {
      err.statusCode = 400;
      throw err;
    });

    const off = await offModel.findOneAndUpdate(
      { code, course, $expr: { $lt: ["$uses", "$max"] } },
      { $inc: { uses: 1 } }
    ).lean();
    if (off) return res.json(off);
    if (await offModel.exists({ code, course })) {
      return res.status(409).json({ message: "This code already used." });
    }
    return res.status(404).json({ message: "Code is not valid" });
  } catch (error) {
    next(error);
  }
};

exports.remove = async (req, res, next) => {
  try {
    await offModel.removeValidation(req.params).catch((err) => {
      err.statusCode = 400;
      throw err;
    });
    const deletedOff = await offModel.findOneAndRemove({
      _id: req.params.id,
    });
    if (!deletedOff) {
      return res.status(404).json({ message: "Off Code Not Found!" });
    }
    return res.json(deletedOff);
  } catch (error) {
    next(error);
  }
};

exports.setOnAll = async (req, res, next) => {
  try {
    await offModel.setAllValidation(req.body).catch((err) => {
      err.statusCode = 400;
      throw err;
    });
    const { discount } = req.body;

    const setDiscountsOnCourses = await courseModel.updateMany({
      discount,
    });

    return res.json({ msg: "Discounts set successfully ✌️" });
  } catch (error) {
    next(error);
  }
};
