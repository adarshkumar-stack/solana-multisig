pub mod constants;
pub mod error;
pub mod instructions;
pub mod state;

use anchor_lang::prelude::*;
use system_instruction::transfer;

pub use instructions::*;
pub use state::*;

declare_id!("BkozvAiZkALrW3neruE6Jzc4bvpfVdLVTzsNpeFMi1DB");

#[program]
pub mod multisig {
    use super::*;

    pub fn create_multisig(ctx: Context<Create>, uuid: u64) -> Result<()> {
        ctx.accounts.multisig.signer_a = ctx.accounts.signer_a.key();
        ctx.accounts.multisig.signer_b = ctx.accounts.signer_b.key();
        ctx.accounts.multisig.signer_c = ctx.accounts.signer_c.key();
        ctx.accounts.multisig.signer_d = ctx.accounts.signer_d.key();
        ctx.accounts.multisig.signer_e = ctx.accounts.signer_e.key();
        ctx.accounts.multisig.bump = ctx.bumps.multisig;
        ctx.accounts.multisig.transaction_initiated = false;
        Ok(())
    }

    pub fn init_txn(ctx: Context<Initiate>, uuid: u64, amount: u64, txn_id: u64) {
        ctx.accounts.multisig.amount = amount;
        ctx.acocunts.multisig.current_txn = txn_id;
        ctx.accounts.multisig.signed_by_a = ctx.accounts.signer.key();

    }

    pub fn sign_txn(ctx: Context<SignTransaction>, uuid: u64, amount: u64, txn_id: u64) {
        let ctx = CpiContext::new({
            transfer(ctx.accounts.signer.key(), ctx.accounts.to.key(), amount);
        }, accounts);
        ctx.accounts.multisig.amount = 0;
        ctx.accounts.multisig.signed_by_a = None;
        ctx.accounts.multisig.signed_by_b = None;
        ctx.accounts.multisig.signed_by_c = None;
        ctx.accounts.multisig.current_txn = None;
        ctx.accounts.multisig.transfer_to = None;
    }
}
