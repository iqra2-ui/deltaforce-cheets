export declare const CHECKOUT_URLS: {
  readonly deltaforce: string;
  readonly hwidSpoofer: string;
  readonly cloudDma: string;
  readonly cloud: string;
  readonly ugc: string;
  readonly skinChanger: string;
};

export declare const CHECKOUT_PATH_REDIRECTS: Map<string, string>;

export declare function resolveCheckoutPathRedirect(pathname: string): string | null;
