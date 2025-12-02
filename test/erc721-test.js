import { loadFixture } from "@nomicfoundation/hardhat-network-helpers";
import { expect } from "chai";
import hre, { ethers } from "hardhat";

describe("MyToken ERC721", function () {
  async function deployMyTokenFixture() {
    const [owner, other] = await ethers.getSigners();
    const MyToken = await ethers.getContractFactory("MyToken");
    const nft = await MyToken.deploy(owner.address);

    return { nft, owner, other };
  }

  describe("Deployment", function () {
    it("Should set correct name and symbol", async function () {
      const { nft } = await loadFixture(deployMyTokenFixture);

      expect(await nft.name()).to.equal("Jade");
      expect(await nft.symbol()).to.equal("JD");
    });
  });

  describe("Minting", function () {
    it("Should mint token 0 to owner with correct URI", async function () {
      const { nft, owner } = await loadFixture(deployMyTokenFixture);

      const uri = "ipfs://example-metadata-cid";
      const tx = await nft.safeMint(owner.address, uri);
      await tx.wait();

      const tokenOwner = await nft.ownerOf(0);
      expect(tokenOwner).to.equal(owner.address);

      const tokenUri = await nft.tokenURI(0);
      expect(tokenUri).to.equal(uri);
    });

    it("Should increment token IDs on each mint", async function () {
      const { nft, owner, other } = await loadFixture(deployMyTokenFixture);

      await nft.safeMint(owner.address, "ipfs://uri-1");
      await nft.safeMint(other.address, "ipfs://uri-2");

      expect(await nft.ownerOf(0)).to.equal(owner.address);
      expect(await nft.ownerOf(1)).to.equal(other.address);
    });
  });
});

