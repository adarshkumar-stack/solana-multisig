pub mod constants;
pub mod error;
pub mod instructions;
pub mod state;

use anchor_lang::prelude::*;

pub use instructions::*;
pub use state::*;

declare_id!("BkozvAiZkALrW3neruE6Jzc4bvpfVdLVTzsNpeFMi1DB");

#[program]
pub mod multisig {
    use super::*;

    pub fn create_multisig(ctx: Context<Create>, uuid: u64) {
        ctx.accounts.multisig.signer_a = ctx.accounts.signer_a.key();
        ctx.accounts.multisig.signer_b = ctx.accounts.signer_b.key();
        ctx.accounts.multisig.signer_c = ctx.accounts.signer_c.key();
        ctx.accounts.multisig.signer_d = ctx.accounts.signer_d.key();
        ctx.accounts.multisig.signer_e = ctx.accounts.signer_e.key();
        ctx.accounts.multisig.bump = ctx.bumps.multisig;
    }

    pub fn init_txn(ctx: Context<Initiate>, uuid: str, amount: u64, txn_id: u64) {
        ctx.accounts.multisig
    }

    pub fn  sign_txn(ctx: Context<SignTransaction>) {
        
    }
}
