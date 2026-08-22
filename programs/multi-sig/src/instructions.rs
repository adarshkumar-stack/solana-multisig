use anchor_lang::prelude::*;
use crate::state::Multisig;

#[derive(Accounts)]
#[instruction(uuid: u64)]
pub struct Create<'info> {
    #[account(
        init,
        payer = signer_a,
        space = 8 + Multisig::INIT_SPACE,
        seeds = [b"multisig_id", uuid.to_le_bytes().as_ref()],
        bump,
    )]
    pub multisig:  Account<'info, Multisig>,
    #[account(mut)]
    pub signer_a: Signer<'info>,
    pub signer_b: Signer<'info>,
    pub signer_c: Signer<'info>,
    pub signer_d: Signer<'info>,
    pub signer_e: Signer<'info>,
    pub system_program: Program<'info, System>
}

#[derive(Accounts)]
#[instruction(uuid: u64)]
pub struct InitiateTransaction<'info> {
    #[account(
        mut,
        constraint= signer.key() == multisig.signer_a.key() || 
                    signer.key() == multisig.signer_b.key() ||
                    signer.key() == multisig.signer_c.key() ||
                    signer.key() == multisig.signer_d.key() ||
                    signer.key() == multisig.signer_e.key()
    )]
    pub signer: Signer<'info>,
    #[account(
        mut,
        seeds=[b"multisig_id", uuid.to_le_bytes().as_ref()],
        bump=multisig.bump
    )]
    pub multisig: Account<'info, Multisig>,
    pub to: Pubkey,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
#[instruction(uuid: u64)]
pub struct SignTransaction<'info> {
    #[account(mut)]
    pub signer: Signer<'info>,
    #[account(
        mut,
        seeds=[b"multisig_id", uuid.to_le_bytes().as_ref()],
        bump=multisig.bump
    )]
    pub multisig: Account<'info, Multisig>,

}
