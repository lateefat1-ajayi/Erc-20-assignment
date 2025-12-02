import hre from "hardhat";
import { ethers } from "ethers";

const CONTRACT_ADDRESS = "0x206C13fEa331880c22799a06D5B467Ba83199606";
const TOKEN_URI = "ipfs://bafkreih4dbuswnoew2t5tjnloeu74fwf5ymfxcwhsexvxun4unnt6xf3ra";

async function main() {
  const provider = new ethers.JsonRpcProvider(
    process.env.SEPOLIA_RPC_URL || hre.config.networks.sepolia.url
  );
  const wallet = new ethers.Wallet(process.env.PRIVATE_KEY || "", provider);

  console.log("Minting from address:", wallet.address);

  const artifact = await hre.artifacts.readArtifact("MyToken");
  const nft = new ethers.Contract(CONTRACT_ADDRESS, artifact.abi, wallet);

  console.log("Calling safeMint with URI:", TOKEN_URI);
  const tx = await nft.safeMint(wallet.address, TOKEN_URI);
  const receipt = await tx.wait();

  console.log("Mint transaction hash:", receipt.hash);

  // Assuming first mint from this contract instance is tokenId 0
  const tokenId = 0n;
  const owner = await nft.ownerOf(tokenId);
  const uri = await nft.tokenURI(tokenId);

  console.log(`Token ${tokenId} owner:`, owner);
  console.log(`Token ${tokenId} URI:`, uri);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});


