import { loadFixture } from "@nomicfoundation/hardhat-toolbox/network-helpers";
import { expect } from "chai";
import hre from "hardhat";

describe("ERC20 Token", function () {
  async function deployERC20TokenFixture() {
    const [owner, account1, account2] = await hre.ethers.getSigners();
    const Erc20Token = await hre.ethers.getContractFactory("Erc20");
    const erc20token = await Erc20Token.deploy("Jade", "JD");

    return { erc20token, owner, account1, account2 };
  }

  describe("Mint", function () {
    it("Should mint initial supply to owner", async function () {
      const { erc20token, owner } = await loadFixture(deployERC20TokenFixture);
      const ownerBalance = await erc20token.balanceOf(owner.address);
      expect(ownerBalance).to.equal(hre.ethers.parseUnits("1000", 18));
    });
  });

  describe("Approve", function () {
    it("Should approve tokens for spender", async function () {
      const { erc20token, owner, account1 } = await loadFixture(
        deployERC20TokenFixture
      );
      const amount = hre.ethers.parseUnits("100", 18);

      await expect(erc20token.connect(owner).approve(account1.address, amount))
        .to.emit(erc20token, "Approval")
        .withArgs(owner.address, account1.address, amount);
    });

    it("Should revert when approving to zero address", async function () {
      const { erc20token, owner } = await loadFixture(deployERC20TokenFixture);
      await expect(
        erc20token
          .connect(owner)
          .approve(hre.ethers.ZeroAddress, hre.ethers.parseUnits("100", 18))
      ).to.be.revertedWith("invalid receiver");
    });
  });

  describe("Allowance", function () {
    it("Should return zero allowance by default", async function () {
      const { erc20token, owner, account1 } = await loadFixture(
        deployERC20TokenFixture
      );
      const allowance = await erc20token.allowance(
        owner.address,
        account1.address
      );
      expect(allowance).to.equal(0);
    });

    it("Should return correct allowance after approval", async function () {
      const { erc20token, owner, account1 } = await loadFixture(
        deployERC20TokenFixture
      );
      const amount = hre.ethers.parseUnits("150", 18);
      await erc20token.connect(owner).approve(account1.address, amount);
      const allowance = await erc20token.allowance(
        owner.address,
        account1.address
      );
      expect(allowance).to.equal(amount);
    });
  });

  describe("TransferFrom", function () {
    it("Should transfer tokens using transferFrom", async function () {
      const { erc20token, owner, account1, account2 } = await loadFixture(
        deployERC20TokenFixture
      );
      const amount = hre.ethers.parseUnits("50", 18);

      await erc20token.connect(owner).approve(account1.address, amount);
      await erc20token
        .connect(account1)
        .transferFrom(owner.address, account2.address, amount);

      const account2Balance = await erc20token.balanceOf(account2.address);
      expect(account2Balance).to.equal(amount);
    });

    it("Should revert when transferFrom exceeds allowance", async function () {
      const { erc20token, owner, account1, account2 } = await loadFixture(
        deployERC20TokenFixture
      );
      await erc20token
        .connect(owner)
        .approve(account1.address, hre.ethers.parseUnits("50", 18));

      await expect(
        erc20token
          .connect(account1)
          .transferFrom(
            owner.address,
            account2.address,
            hre.ethers.parseUnits("100", 18)
          )
      ).to.be.revertedWith("insufficient allowance");
    });
  });

  describe("Burn", function () {
    it("Should burn tokens and decrease balance", async function () {
      const { erc20token, owner } = await loadFixture(deployERC20TokenFixture);
      const burnAmount = hre.ethers.parseUnits("100", 18);
      const initialBalance = await erc20token.balanceOf(owner.address);

      await expect(erc20token.connect(owner).burn(burnAmount))
        .to.emit(erc20token, "Transfer")
        .withArgs(owner.address, hre.ethers.ZeroAddress, burnAmount);

      const newBalance = await erc20token.balanceOf(owner.address);
      expect(newBalance).to.equal(initialBalance - burnAmount);
    });

    it("Should decrease total supply after burn", async function () {
      const { erc20token, owner } = await loadFixture(deployERC20TokenFixture);
      const initialSupply = await erc20token.totalSupply();
      const burnAmount = hre.ethers.parseUnits("50", 18);

      await erc20token.connect(owner).burn(burnAmount);
      const newSupply = await erc20token.totalSupply();
      expect(newSupply).to.equal(initialSupply - burnAmount);
    });

    it("Should revert when burning more than balance", async function () {
      const { erc20token, account1 } = await loadFixture(
        deployERC20TokenFixture
      );
      await expect(
        erc20token.connect(account1).burn(hre.ethers.parseUnits("100", 18))
      ).to.be.revertedWith("insufficient balance");
    });
  });
});
