{
  description = "The PR review looprails: looprail, Claude Code, Antigravity, and the tools the looprails run.";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
    looprail = {
      url = "git+ssh://git@github.com/SkyG-Org/Looprails.git";
      inputs.nixpkgs.follows = "nixpkgs";
    };
  };

  outputs =
    { nixpkgs, looprail, ... }:
    let
      inherit (nixpkgs) lib;
      forAllSystems = lib.genAttrs (builtins.attrNames looprail.packages);
    in
    {
      devShells = forAllSystems (
        system:
        let
          # Claude Code and Antigravity are unfree.
          pkgs = import nixpkgs {
            inherit system;
            config.allowUnfree = true;
          };
          wanted = [
            looprail.packages.${system}.looprail
            pkgs.claude-code
            pkgs.claude-agent-acp
            pkgs.antigravity-cli
            pkgs.git
            pkgs.jq
            pkgs.nodejs
            pkgs.gh
          ];
        in
        {
          default = pkgs.mkShell {
            packages = builtins.filter (lib.meta.availableOn pkgs.stdenv.hostPlatform) wanted;
            shellHook = ''
              PR_REVIEW_ROOT=$(git rev-parse --show-toplevel 2> /dev/null || pwd)
              export PR_REVIEW_ROOT
              if [ -f "$PR_REVIEW_ROOT/env.sh" ]; then . "$PR_REVIEW_ROOT/env.sh"; fi
            '';
          };
        }
      );
    };
}
