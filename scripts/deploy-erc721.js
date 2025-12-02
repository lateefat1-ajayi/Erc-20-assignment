import hre from "hardhat";
import { ethers } from "ethers";

async function main() {
  const provider = new ethers.JsonRpcProvider(
    process.env.SEPOLIA_RPC_URL || hre.config.networks.sepolia.url
  );
  const wallet = new ethers.Wallet(process.env.PRIVATE_KEY || "", provider);

  console.log("Deploying MyToken with:", wallet.address);

  // Get contract artifact
  const artifact = await hre.artifacts.readArtifact("MyToken");
  const factory = new ethers.ContractFactory(
    artifact.abi,
    artifact.bytecode,
    wallet
  );

  const nft = await factory.deploy(wallet.address);
  await nft.waitForDeployment();

  const address = await nft.getAddress();
  console.log("MyToken deployed to:", address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});


