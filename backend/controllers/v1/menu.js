const menuModel = require("../../models/menu");

exports.getAll = async (req, res, next) => {
  try {
    const menus = await menuModel.find().lean();
    if (menus.length === 0) {
      return res.status(404).json({ message: "No Menus Available!" });
    }

    for (const menu of menus) {
      const submenus = [];
      for (let i = 0; i < menus.length; i++) {
        const m = menus[i];
        if (m.parent?.equals(menu._id)) {
          submenus.push(menus.splice(i, 1)[0]);
          i = i - 1;
        }
      }
      menu.submenus = submenus;
    }

    return res.json(menus);
  } catch (error) {
    next(error);
  }
};

exports.create = async (req, res, next) => {
  try {
    await menuModel.createValidation(req.body).catch((err) => {
      err.statusCode = 400;
      throw err;
    });

    const { href, title, parent } = req.body;

    const menu = await menuModel.create({ title, href, parent });

    return res.status(201).json(menu);
  } catch (error) {
    next(error);
  }
};

exports.update = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, href, parent } = await menuModel.createValidation({
      ...req.body, parent: req.body.parent === "" ? null : req.body.parent,
    }).catch(error => {
      error.statusCode = 400;
      throw error;
    });
    await menuModel.removeValidation(req.params).catch(error => {
      error.statusCode = 400;
      throw error;
    });

    const menu = await menuModel.findById(id).lean();
    if (!menu) return res.status(404).json({ message: "Menu Not Found!" });

    const fields = { title, href };
    if (parent !== undefined && parent !== (menu.parent?.toString() ?? null)) {
      const visited = new Set([id.toLowerCase()]);
      let ancestorID = parent;
      while (ancestorID) {
        if (visited.has(ancestorID.toLowerCase())) {
          return res.status(400).json({ message: "والد منو نمی‌تواند خود منو یا یکی از زیرمنوهای آن باشد." });
        }

        visited.add(ancestorID.toLowerCase());
        const ancestor = await menuModel.findById(ancestorID).select("parent").lean();
        if (!ancestor) return res.status(400).json({ message: "منوی والد پیدا نشد." });
        ancestorID = ancestor.parent?.toString();
      }
      fields.parent = parent;
    }

    const updatedMenu = await menuModel.findByIdAndUpdate(id, fields, { new: true, runValidators: true });
    if (!updatedMenu) return res.status(404).json({ message: "Menu Not Found!" });
    return res.json(updatedMenu);
  } catch (error) {
    next(error);
  }
};

exports.getAllTopbarLinks = async (req, res, next) => {
  try {
    const menus = await menuModel.find().lean();
    if (menus.length === 0) {
      return res.status(404).json({ message: "No Topbar Link Available!" });
    }
    let topbarLinks = [];

    for (const menu of menus) {
      if (menu.parent) {
        topbarLinks.push(menu);
      }
    }
    res.json(topbarLinks);
  } catch (error) {
    next(error);
  }
};

exports.getAllPanelMenus = async (req, res, next) => {
  try {
    const menus = await menuModel.find({}).populate("parent").lean();
    if (menus.length === 0) {
      return res.status(404).json({ message: "No Topbar Link Available!" });
    }
    res.json(menus);
  } catch (error) {
    next(error);
  }
};

exports.remove = async (req, res, next) => {
  try {
    await menuModel.removeValidation(req.params).catch((err) => {
      err.statusCode = 400;
      throw err;
    });
    const deletedMenu = await menuModel.findOneAndRemove({
      _id: req.params.id,
    });
    if (!deletedMenu) {
      return res.status(404).json({ message: "Menu Not Found!" });
    }
    return res.json(deletedMenu);
  } catch (error) {
    next(error);
  }
};
