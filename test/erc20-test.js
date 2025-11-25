// import { ethers } from "hardhat";
// import { expect } from "chai";

// describe("ERC20 Token", function () {
//   let Token, token, owner, addr1, addr2;

//   beforeEach(async function () {
//     [owner, addr1, addr2] = await ethers.getSigners();
//     Token = await ethers.getContractFactory("Erc20");
//     token = await Token.deploy("Jade", "JD");
//     await token.deployed();
//   });

//   it("Should assign initial supply to deployer", async function () {
//     const ownerBalance = await token.balanceOf(owner.address);
//     expect(ownerBalance).to.equal(ethers.utils.parseUnits("1000", 18));
//   });

//   it("Should transfer tokens between accounts", async function () {
//     await token.transfer(addr1.address, ethers.utils.parseUnits("100", 18));
//     const addr1Balance = await token.balanceOf(addr1.address);
//     expect(addr1Balance).to.equal(ethers.utils.parseUnits("100", 18));
//   });

//   it("Should approve and transferFrom correctly", async function () {
//     await token.approve(addr1.address, ethers.utils.parseUnits("50", 18));
//     await token.connect(addr1).transferFrom(owner.address, addr2.address, ethers.utils.parseUnits("50", 18));
//     const addr2Balance = await token.balanceOf(addr2.address);
//     expect(addr2Balance).to.equal(ethers.utils.parseUnits("50", 18));
//   });
// });
