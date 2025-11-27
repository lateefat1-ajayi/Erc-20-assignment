// SPDX-License-Identifier: MIT
pragma solidity ^0.8.26;

contract Erc20{
    
    mapping(address account => uint256) private _balances;

    mapping(address account => mapping(address spender => uint256)) private _allowances;

    uint256 private _totalSupply;

    string private _name;
    string private _symbol;

    event Transfer(address indexed from, address indexed to, uint256 value);
    event Approval(address indexed owner, address indexed spender, uint256 value);


    constructor (string memory name_, string memory symbol_){
        _name = name_;
        _symbol = symbol_;
        _mint(msg.sender, 1000 * 10**18); 
    }

    function name() public view virtual returns (string memory){
        return _name;
    }

    function symbol() public view virtual returns (string memory){
        return _symbol;
    }

    function decimals() public view virtual returns (uint8){
        return 18;
    }

    function totalSupply() public view virtual returns (uint256){
        return _totalSupply;
    }

    function balanceOf(address account) public view virtual returns (uint256){
        return _balances[account];
    }

    function transfer(address to, uint256 value) public virtual returns (bool) {
    address owner = msg.sender;
    require(owner != address(0), "invalid sender");
    require(to != address(0), "invalid receiver");
    require(_balances[owner] >= value, "insufficient balance");

    _balances[owner] -= value;
    _balances[to] += value;

    emit Transfer(owner, to, value);
    return true;
    }

        function allowance(address owner, address spender) public view virtual returns (uint256) {
            return _allowances[owner][spender];
        }

        function approve(address spender, uint256 value) public virtual returns (bool) {
        address owner = msg.sender;
        require(owner != address(0), "invalid sender");
        require(spender != address(0), "invalid receiver");

        _allowances[owner][spender] = value;

        emit Approval(owner, spender, value);
        return true;
    }


    function transferFrom(address from, address to, uint256 value) public virtual returns (bool) {
    address spender = msg.sender;
    require(from != address(0), "invalid sender");
    require(to != address(0), "invalid receiver");
    require(_balances[from] >= value, "insufficient balance");
    require(_allowances[from][spender] >= value, "insufficient allowance");

    _allowances[from][spender] -= value;

    _balances[from] -= value;
    _balances[to] += value;

    emit Transfer(from, to, value);
    return true;
    }


    function _mint(address account, uint256 value)internal {
        require (account != address(0), "Invalid account");
        _totalSupply += value;
        _balances[account] += value;

        emit Transfer(address(0), account, value);
    }

    function burn(uint256 value) public virtual returns (bool) {
        address account = msg.sender;
        require(account != address(0), "invalid sender");
        require(_balances[account] >= value, "insufficient balance");

        _balances[account] -= value;
        _totalSupply -= value;

        emit Transfer(account, address(0), value);
        return true;
    }

}