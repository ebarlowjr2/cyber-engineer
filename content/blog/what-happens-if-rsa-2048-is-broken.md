---
title: "What Happens If RSA-2048 Is Broken?"
date: "2026-12-02T00:00:00"
author: "Eddie Barlow"
category: "Cybersecurity"
excerpt: "From padlocks and secret notes to smart cards and software updates, here's what RSA-2048 protects and how to try it yourself with a five-minute lab."
readTime: "9 min read"
slug: "what-happens-if-rsa-2048-is-broken"
thumbnail: "/images/blog/rsa-2048-padlock.jpg"
thumbnailAlt: "An open brass padlock, a locked box, and a separate key laid out on a workbench"
thumbnailCredit: "AI-generated illustration"
socialImage: "/images/blog/rsa-2048-padlock.jpg"
---

# What Happens If RSA-2048 Is Broken?

Off and on over the last few years, there have been rumblings of RSA-2048 being broken by large language models (LLMs). A friend of mine shared a concerning post last week asking, "Has it fallen?" I wasn't surprised to find that a lot of people had no idea what RSA-2048 was or what it would mean if it fell.

After explaining the high-level functionality to one of the owners at Anovas Integrated Systems, I realized this would be a good, fun blog to create. And if I could figure out a lil project to go with it and make it fun for my kids, then why not?

For me, I've been a DoW/DoD contractor for almost 20 years, and public key infrastructure (PKI) is something that's naturally woven into how we operate, from emails to systems access to even building access. To understand why RSA-2048 is such a big deal, let me explain using a padlock.

> **Field note.** An RSA key can help keep a message private or prove who signed it. The impact of a break depends on which of those jobs a system relies on RSA to do.

## Explain It With a Padlock

![An open brass padlock, a locked box, and a separate key laid out on a workbench](/images/blog/rsa-2048-padlock.jpg)

Imagine you and your friend are on different sides of the playground. Your friend wants to send you a secret note, and another kid is going to carry it over. You give your friend an **open padlock** that can snap shut without a key. You keep the **only key** in your pocket.

- **Share the open lock.** Your friend can use it, and you can hand out more open locks that fit your same key. In RSA, that's the **public key**.
- **Lock the note.** Your friend puts the note in a box and snaps the lock shut. That's **encryption**. The locked box is the **ciphertext**. The messenger can carry it without reading what's inside.
- **Open the box.** You unlock the box and read the note. That's **decryption**. The key you kept in your pocket is your **private key**.

### Whose Lock Is It?

Imagine the teacher hands out labeled locks and everyone trusts the teacher to check whose lock is whose. That's what a **certificate authority** does when it signs a certificate that ties an identity to a public key.

### Who Wrote the Note?

Anybody with your open lock can send you a locked box. Picture your friend using their own special stamp to mark a note. A **digital signature** is like a stamp that also lets you check whether a single word changed.

Your friend signs with their private key, and you check it with their public key. The note can be out in the open for that check.

### What Would It Mean to Break the Lock?

Suppose somebody finds a way to make a working key by looking at a lock. If it works on **one** lock, the notes sent to that person could be exposed. If it's practical for **ordinary locks of the same design**, the whole playground needs new locks. That's the difference between a single RSA key compromise and a practical break of RSA-2048.

## How RSA-2048 Works

RSA stands for **Rivest, Shamir, and Adleman**. In a typical two-prime RSA key, two large, randomly generated primes `p` and `q` are multiplied to get the **modulus** `n`. The `2048` is the length of `n` in bits, which is about 617 decimal digits.

- **Public key.** The modulus `n` and public exponent `e`, typically `65537`.
- **Private key.** Includes a private exponent `d` derived using information about the prime factors.

The RSA encryption primitive treats the encoded message as an integer `m`. It raises `m` to the power `e` and keeps the remainder after division by `n`, written `c = m^e mod n`. The matching private operation recovers the encoded message with `m = c^d mod n`.

### A Factoring Puzzle for the Kids

Multiply `11 × 17` and you get `187`. Give your kids just `187` and ask which two primes produced it. That's **factoring**.

Finding the two primes behind a real RSA modulus lets you derive the corresponding private key. For a well-generated 2048-bit key, the known methods for recovering that secret are computationally impractical. A break could also come from a shortcut that bypasses factoring.

### Encryption and Signatures

**RSA-OAEP** adds randomized padding to a short message before the public-key operation. Decryption uses the private key and checks the padding. In systems that use RSA for encryption, RSA often protects a small symmetric key while a cipher such as AES encrypts the bulk data.

**RSA-PSS** hashes the message and encodes the digest with a randomized salt before signing with the private key. The public key verifies the signature against the message. A certificate or another trusted process tells you whose key you verified.

## What About the AI Rumors?

As of December 2, 2026, I haven't seen credible, publicly verifiable evidence of a practical break of well-generated RSA-2048 keys.

- **AI-assisted factoring.** Cognition used AI to help factor the RSA-260 challenge number. The `260` counts decimal digits, which comes out to about **862 bits**.
- **Quantum estimates.** Craig Gidney estimated that a future quantum machine meeting specific assumptions could factor RSA-2048 in under a week with fewer than a million noisy physical qubits. A November 2026 preprint used LLM assistance to lower an estimated quantum gate count.
- **Lattice cryptography.** Anthropic's November papers addressed a different family of mathematical problems. The UK's National Cyber Security Centre assessed that the theoretical result poses no threat to deployed ML-KEM or ML-DSA.

The proof I'd look for is an independently checked result on an ordinary 2048-bit RSA modulus at a practical cost, or an equally convincing demonstration that a generic RSA-2048 encryption or signature scheme can be defeated. Until then, the practical question is what your systems depend on.

## What Would Break in the Real World?

### Encrypted Email and Archives

If archived messages contain session keys wrapped with a compromised RSA recipient key, someone with the archive could recover those session keys and read the messages. Rotating the recipient key today leaves those old copies exposed. Recorded sessions that used static RSA key exchange in older TLS face a similar risk.

### Websites and VPNs

Recovery of a server's RSA signing key could let someone impersonate the server if they can get clients to connect to them.

In a typical certificate-authenticated TLS 1.3 session, temporary key agreement provides **forward secrecy**. If that key agreement remains secure, a later compromise of the server's RSA signing key leaves previously captured sessions protected.

### Software Updates and Certificates

A forged signature could make an altered update appear authentic to a device that still trusts the affected RSA key. A compromised certificate authority key could let someone issue fraudulent certificates within that authority's scope. Recovery includes replacing affected keys and updating what verifiers trust.

### Smart Cards, Logins, and Badges

A smart card can keep a private key from being exported. If someone can derive that key from public information, they could forge the signatures an RSA-dependent login or badge system checks. Whether an impostor gets in still depends on the other checks that system requires.

### Where I'd Start at Work

**Where do we use RSA, and what do we use it for?** I'd inventory certificate chains, VPNs, smart cards, encrypted archives, and signing systems. I'd prioritize information we need to keep secret for years and practice replacing keys and trust anchors before an emergency.

NIST's migration guidance distinguishes **ML-KEM** for establishing shared keys from **ML-DSA** and **SLH-DSA** for signatures.

## Hands-On Lab

Let's send a secret mission note, then change the launch time and see what the signature check says.

### Start in Your Browser

- **Open the terminal.** Open [CrypTool's OpenSSL terminal](https://www.cryptool.org/en/cto/openssl/) in a second tab so you can keep these instructions beside it. A computer with a keyboard is easiest. There's no account or software to install.
- **Check that it works.** Click the black terminal near the top. At the `$` prompt, enter `openssl version` and press **Enter**. When you see a line starting with `OpenSSL`, you're ready.
- **Run one command at a time.** Paste a command, press **Enter**, and wait for the `$` prompt before pasting the next. A long command may wrap across the screen. Keep the same tab open and use the practice note and keys from this lab.

### Step 1: Make the Padlock

The first command makes a 2048-bit private key. The second makes the public key you can hand out like an open lock.

```openssl
openssl genpkey -quiet -algorithm RSA -pkeyopt rsa_keygen_bits:2048 -out rsa-private.pem

openssl pkey -in rsa-private.pem -pubout -out rsa-public.pem
```

**Checkpoint.** Both commands can return to `$` without printing a result. Click **Files** below the terminal to see `rsa-private.pem` and `rsa-public.pem`, then click the terminal again to continue.

### Step 2: Lock and Open the Note

The first command uses the public key to encrypt the note into `rsa-locked.bin`. Ask the kids which key opens the note, then run the second command.

```openssl
echo "Launch the paper rocket at 4 PM." | openssl pkeyutl -encrypt -pubin -inkey rsa-public.pem -out rsa-locked.bin -pkeyopt rsa_padding_mode:oaep -pkeyopt rsa_oaep_md:sha256

openssl pkeyutl -decrypt -inkey rsa-private.pem -in rsa-locked.bin -pkeyopt rsa_padding_mode:oaep -pkeyopt rsa_oaep_md:sha256
```

**Checkpoint.** The decrypt command prints `Launch the paper rocket at 4 PM.` If OpenSSL can't find a file, check that the previous command finished and that you're in the same tab.

### Step 3: Sign the Note and Change the Time

The first two commands make a separate signing key pair. The third signs the `4 PM` note. The last two check the **same signature** against two different launch times.

```openssl
openssl genpkey -quiet -algorithm RSA-PSS -pkeyopt rsa_keygen_bits:2048 -out sign-private.pem

openssl pkey -in sign-private.pem -pubout -out sign-public.pem

echo "Launch the paper rocket at 4 PM." | openssl dgst -sha256 -sign sign-private.pem -out rsa-signature.bin

echo "Launch the paper rocket at 4 PM." | openssl dgst -sha256 -verify sign-public.pem -signature rsa-signature.bin

echo "Launch the paper rocket at 5 PM." | openssl dgst -sha256 -verify sign-public.pem -signature rsa-signature.bin
```

**Checkpoint.** The `4 PM` note returns `Verified OK`. The `5 PM` note returns `Verification failure` and may print several error lines. That failure is the result you want. You just caught a change to the note with its signature.

### Other Ways to Try It

- **Your own terminal.** On a computer, Raspberry Pi, or existing Linux VM, check for OpenSSL 3.x or 4.x with `openssl version`. Run the setup below, then return to Step 1 and use the same commands in that terminal. If you're creating a cloud VM, check your account's free-tier or credit limits first.
- **Kitchen table.** Pick a sender, messenger, and recipient. Use a snap-shut lock, box, and paper note. Ask the kids what changes if the messenger gets a copy of the key.

```bash
lab_dir=$(mktemp -d "${TMPDIR:-/tmp}/rsa-padlock.XXXXXX") && cd "$lab_dir" && umask 077
```

## The Takeaway

If the kids come away knowing who can close the lock, who can open it, and how to spot a changed launch time, they've already learned the difference between confidentiality and authenticity. That's a pretty good outcome for a paper rocket that hasn't even left the kitchen yet.

## References

- **RSA and PKI.** [PKCS #1 RSA specification](https://www.rfc-editor.org/rfc/rfc8017.html), [X.509 certificate profile](https://www.rfc-editor.org/rfc/rfc5280.html)
- **Factoring and AI.** [Cognition's RSA-260 report](https://cognition.com/blog/factoring-rsa-260), [Gidney's quantum estimate](https://arxiv.org/abs/2505.15917), [LLM-assisted quantum circuit preprint](https://arxiv.org/abs/2611.31158)
- **Lattice research.** [Cryptography Incident Review Group assessment](https://cirg.org/statements/1/), [UK NCSC statement](https://www.ncsc.gov.uk/sites/default/files/2026-12/NCSC-statement-on-recent-post-quantum-cryptography-research_0.pdf)
- **Real-world protocols.** [TLS 1.3 security properties](https://www.rfc-editor.org/rfc/rfc8446.html#appendix-E.1), [NIST PIV authentication](https://pages.nist.gov/FIPS201/FIPS201.html)
- **Migration.** [NIST post-quantum standards](https://csrc.nist.gov/projects/post-quantum-cryptography), [NIST transition report](https://csrc.nist.gov/pubs/ir/8547/final)
- **OpenSSL.** [Encryption and decryption](https://docs.openssl.org/3.0/man1/openssl-pkeyutl/), [RSA-PSS keys](https://docs.openssl.org/3.0/man7/RSA-PSS/), [Signing and verification](https://docs.openssl.org/3.1/man1/openssl-dgst/)
- **Browser lab.** [CrypTool's OpenSSL terminal](https://www.cryptool.org/en/cto/openssl/)
- **Cloud offers.** [Amazon EC2 free-tier terms](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-free-tier-usage.html), [Azure free services](https://azure.microsoft.com/en-us/pricing/free-services/)
