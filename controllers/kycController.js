const router = require("express").Router();
const KYC = require("./../models/kyc");
const authMiddleware = require("./../middleware/middleware");

router.post("/updateKYC", authMiddleware, async (req, res) => {
  try {
    const { DOB, phoneNumber, profilePicture, idType, user } = req.body;
    const userId = req.userId;

    let kyc = await KYC.findOne({ user: userId });

    if (kyc) {
      kyc.DOB = DOB;
      kyc.phoneNumber = phoneNumber;
      kyc.profilePicture = profilePicture;
      kyc.idType = idType;

      const updateKYC = await kyc.save();
      return res
        .status(200)
        .send({ message: "KYC updated", success: true, updateKYC });
    }
    //   Create new KYC
    kyc = new KYC({
      user: userId,
      DOB,
      phoneNumber,
      profilePicture,
      idType,
    });
    const createKYC = await kyc.save();
    return res
      .status(200)
      .send({ message: "KYC updated", success: true, createKYC });
  } catch (error) {
    res.status(500).send({
      message: error.message,
      success: false,
    });
  }
});

module.exports = router;
