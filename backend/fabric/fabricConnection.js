"use strict";

const { Gateway, Wallets } = require("fabric-network");
const path = require("path");
const fs = require("fs");

// Paths
const connectionProfilePath = path.join(
  __dirname,
  "..",
  "connection",
  "connection-profile.json",
);
const walletPath = path.join(__dirname, "..", "wallet");

// Get admin identity from Hyperledger test-network
async function enrollAdmin() {
  try {
    const wallet = await Wallets.newFileSystemWallet(walletPath);

    // Check if already enrolled
    const identity = await wallet.get("admin");
    if (identity) {
      console.log("Admin identity already exists in wallet");
      return;
    }

    // Read admin credentials from test-network
    const credPath = path.join(
      "/home/gurkirat_linux/hyperledger/fabric-samples/test-network/organizations/peerOrganizations/org1.example.com/users/Admin@org1.example.com/msp",
    );

    const certificate = fs
      .readFileSync(
        path.join(credPath, "signcerts", "Admin@org1.example.com-cert.pem"),
      )
      .toString();

    const privateKeyFile = fs.readdirSync(path.join(credPath, "keystore"))[0];

    const privateKey = fs
      .readFileSync(path.join(credPath, "keystore", privateKeyFile))
      .toString();

    const adminIdentity = {
      credentials: { certificate, privateKey },
      mspId: "Org1MSP",
      type: "X.509",
    };

    await wallet.put("admin", adminIdentity);
    console.log("Admin identity added to wallet");
  } catch (error) {
    console.error("Failed to enroll admin:", error);
    throw error;
  }
}

// Connect to Hyperledger Fabric network
async function connectToNetwork() {
  try {
    await enrollAdmin();

    const wallet = await Wallets.newFileSystemWallet(walletPath);
    const connectionProfile = JSON.parse(
      fs.readFileSync(connectionProfilePath, "utf8"),
    );

    const gateway = new Gateway();
    await gateway.connect(connectionProfile, {
      wallet,
      identity: "admin",
      discovery: { enabled: true, asLocalhost: true },
    });

    const network = await gateway.getNetwork("healthchannel");
    const contract = network.getContract("healthcare");

    return { gateway, contract };
  } catch (error) {
    console.error("Failed to connect to network:", error);
    throw error;
  }
}

module.exports = { connectToNetwork };
