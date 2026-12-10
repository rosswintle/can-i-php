/**
 * The format of this file is documented in the README.md.
 *
 * The file is ordered with entries related to the most recent version of
 * PHP at the top, and the oldest version at the bottom.
 *
 * That means:
 *  - A feature added in the most recent version of PHP goes at the top of the file.
 *  - Equally a feature deprecated or removed in the most recent version of PHP
 *    will also go at the top of the file.
 *  - A feature added in the oldest version will go at the bottom of the file. UNLESS
 *    it is then deprecated or removed in a newer version.
 */
const features = [
  {
    name: "Partial Function Application",
    description:
      "Use one or more <code>?</code> placeholders in a function call to keep them open while you fix some arguments on the spot. Such call returns a Closure that accepts only the remaining arguments.",
    keywords: ["functions", "closures"],
    added: "8.6",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Release Notes",
        url: "https://www.php.net/releases/8.6/en.php#partial-function-application",
      },
      {
        name: "Exakat.io",
        url: "https://www.exakat.io/partial-function-application-in-php-8-6-use-cases/",
      }
    ],
  },
  {
    name: "Readonly Property With Default Values",
    description:
      "Instance readonly properties, including those in readonly classes, can now declare a default value. The property is set at instantiation and cannot be changed later.",
    keywords: ["classes", "properties", "readonly"],
    added: "8.6",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Release Notes",
        url: "https://www.php.net/releases/8.6/en.php#readonly-property-defaults",
      },
    ],
  },
  {
    name: "#[\\Override] on Class Constants and Enum Cases",
    description:
      "The <code>#[\\Override]</code> attribute may be applied to class constants and enum cases, on top of methods. PHP checks that the constant overrides a constant from a parent class or interface.",
    keywords: ["attributes", "classes", "enums", "constants"],
    added: "8.6",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Release Notes",
        url: "https://www.php.net/releases/8.6/en.php",
      },
    ],
  },
  {
    name: "Enums with __debugInfo()",
    description:
      "Enums can now implement the <code>__debugInfo()</code> magic method to control what <code>var_dump()</code> and <code>print_r()</code> show for them.",
    keywords: ["enums", "debugging"],
    added: "8.6",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Release Notes",
        url: "https://www.php.net/releases/8.6/en.php",
      },
    ],
  },
  {
    name: "Modifiable Objects in Constants",
    description:
      "An object stored in a constant can now have its properties modified directly. The constant still refers to the same object, but the content of its properties may change: <code>Config::DEFAULTS-&gt;timeout = 30;</code>",
    keywords: ["constants", "objects"],
    added: "8.6",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Release Notes",
        url: "https://www.php.net/releases/8.6/en.php",
      },
    ],
  },
  {
    name: "Parameter Doc Comments In Reflection",
    description:
      "Function and method parameters can carry their own doc comment, which is accessible with <code>ReflectionParameter::getDocComment()</code>.",
    keywords: ["reflection", "documentation", "parameters"],
    added: "8.6",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Release Notes",
        url: "https://www.php.net/releases/8.6/en.php",
      },
    ],
  },
  {
    name: "ReflectionProperty::isReadable() and isWritable()",
    description:
      "Two new reflection methods report whether a property can be read or written, for a given scope and object.",
    keywords: ["reflection", "properties"],
    added: "8.6",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Release Notes",
        url: "https://www.php.net/releases/8.6/en.php",
      },
    ],
  },
  {
    name: "Pipe Operator: |>",
    description:
      'The pipe operator allows chaining function calls together without dealing with intermediary variables. This enables replacing many successive calls as a chain that can be read left to right, rather than inside-out.',
    keywords: ["chaining", "operators"],
    added: "8.5",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Release Notes",
        url: "https://www.php.net/releases/8.5/en.php#pipe-operator",
      },
      { name: "PHP RFC", url: "https://wiki.php.net/rfc/pipe-operator-v3" },
      {
        name: "PHP.Watch",
        url: "https://php.watch/versions/8.5/pipe-operator",
      },
    ],
  },
  {
    name: "array_first()",
    description:
      "Returns the first value of an array. If the array is empty, `null` is returned (making it easy to compose with the `??` operator).",
    keywords: ["arrays"],
    added: "8.5",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/function.array-first.php",
      },
      { name: "PHP RFC", url: "https://wiki.php.net/rfc/array_first_last" },
      {
        name: "Laravel News",
        url: "https://laravel-news.com/native-array-first-and-array-last-functions-in-php-85",
      },
      {
        name: "PHP.Watch",
        url: "https://php.watch/versions/8.5/array_first-array_last",
      },
    ],
  },
  {
    name: "array_last()",
    description:
      "Returns the last value of an array. If the array is empty, `null` is returned (making it easy to compose with the `??` operator).",
    keywords: ["arrays"],
    added: "8.5",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/function.array-last.php",
      },
      { name: "PHP RFC", url: "https://wiki.php.net/rfc/array_first_last" },
      {
        name: "Laravel News",
        url: "https://laravel-news.com/native-array-first-and-array-last-functions-in-php-85",
      },
      {
        name: "PHP.Watch",
        url: "https://php.watch/versions/8.5/array_first-array_last",
      },
    ],
  },
  {
    name: "URI Extension",
    description:
      "The new always-available URI extension provides APIs to securely parse and modify URIs and URLs according to the RFC 3986 and the WHATWG URL standards.",
    keywords: ["url", "uri", "addresses", "extensions"],
    added: "8.5",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Release Notes",
        url: "https://www.php.net/releases/8.5/en.php#new-uri-extension",
      },
      { name: "PHP RFC", url: "https://wiki.php.net/rfc/url_parsing_api" },
      {
        name: "Laravel News",
        url: "https://laravel-news.com/php-85-introduces-a-new-uri-extension",
      },
    ],
  },
  {
    name: "Closure::getCurrent()",
    description:
      "Allow closures to be aliased to a variable that can be used within the closure, allowing self-reference and recursion.",
    keywords: ["closures", "recursion", "functions"],
    added: "8.5",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP RFC",
        url: "https://wiki.php.net/rfc/closure_self_reference",
      },
      {
        name: "Laravel News",
        url: "https://laravel-news.com/retrieve-the-currently-executing-closure-in-php-85",
      },
    ],
  },
  {
    name: "Fatal Error Backtraces through fatal_error_backtraces settings",
    description: "",
    keywords: ["settings", "errors", "debugging"],
    added: "8.5",
    deprecated: null,
    removed: null,
    resources: [
      { name: "PHP RFC", url: "https://wiki.php.net/rfc/error_backtraces_v2" },
      {
        name: "PHP.Watch",
        url: "https://php.watch/versions/8.5/fatal_error_backtraces",
      },
      {
        name: "Laravel News",
        url: "https://laravel-news.com/php-fatal-error-backtraces-in-php-85",
      },
    ],
  },
  {
    name: "--ini=diff command-line option",
    description:
      "Lists INI directives that differ from the built-in default values",
    keywords: ["cli", "commandline", "diff", "ini", "settings"],
    added: "8.5",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Laravel News",
        url: "https://laravel-news.com/php-85-introduces-an-ini-diff-option",
      },
      { name: "PHP.Watch", url: "https://php.watch/versions/8.5/cli-ini-diff" },
    ],
  },
  {
    name: "Closures and callables in constant expressions",
    description:
      "Static closures and first-class callables can now be used in constant expressions. This includes attribute parameters, default values of properties and parameters, and constants.",
    keywords: [
      "closures",
      "functions",
      "constants",
      "expressions",
      "attributes",
    ],
    added: "8.5",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Release Notes",
        url: "https://www.php.net/releases/8.5/en.php#closures-in-const-expr",
      },
      {
        name: "PHP RFC",
        url: "https://wiki.php.net/rfc/closures_in_const_expr",
      },
      {
        name: "Laravel News",
        url: "https://laravel-news.com/support-closures-in-constant-expressions-in-php-8-5",
      },
    ],
  },
  {
    name: "curl_multi_get_handles()",
    description:
      "Returns an array of `CurlHandle` objects from a `CurlMultiHandle` object.",
    keywords: ["curl"],
    added: "8.5",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP.Watch",
        url: "https://php.watch/versions/8.5/curl_multi_get_handles",
      },
    ],
  },
  {
    name: "Clone with",
    description:
      "It is now possible to update properties during object cloning by passing an associative array to the `clone()` function.",
    keywords: ["objects"],
    added: "8.5",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Release Notes",
        url: "https://www.php.net/releases/8.5/en.php#clone-with",
      },
      { name: "PHP RFC", url: "https://wiki.php.net/rfc/clone_with_v2" },
    ],
  },
  {
    name: "Persistent cURL Share Handles - curl_share_init_persistent()",
    description:
      "Unlike `curl_share_init()`, handles created by `curl_share_init_persistent()` will not be destroyed at the end of the PHP request.",
    keywords: ["curl"],
    added: "8.5",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Release Notes",
        url: "https://www.php.net/releases/8.5/en.php#persistent-curl-share-handles",
      },
      {
        name: "PHP RFC",
        url: "https://wiki.php.net/rfc/curl_share_persistence",
      },
      {
        name: "PHP RFC",
        url: "https://wiki.php.net/rfc/curl_share_persistence_improvement",
      },
    ],
  },
  {
    name: "PHP_BUILD_PROVIDER constant",
    description:
      "Contains the PHP_BUILD_PROVIDER environment variable set at build time.",
    keywords: ["constants"],
    added: "8.5",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP.Watch",
        url: "https://php.watch/versions/8.5/PHP_BUILD_PROVIDER",
      },
    ],
  },
  {
    name: "PHP_BUILD_DATE constant",
    description: "Contains the time and date the PHP binary is built",
    keywords: ["constants"],
    added: "8.5",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP.Watch",
        url: "https://php.watch/versions/8.5/PHP_BUILD_DATE",
      },
    ],
  },
  {
    name: "get_error_handler()",
    description: "Gets the user-defined error handler function.",
    keywords: ["errors", "functions"],
    added: "8.5",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/function.get-error-handler.php",
      },
      {
        name: "PHP RFC",
        url: "https://wiki.php.net/rfc/get-error-exception-handler",
      },
      {
        name: "PHP.Watch",
        url: "https://php.watch/versions/8.5/get_error_handler-get_exception_handler",
      },
    ],
  },
  {
    name: "get_exception_handler()",
    description: "Gets the user-defined error handler function.",
    keywords: ["errors", "functions"],
    added: "8.5",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/function.get-exception-handler.php",
      },
      {
        name: "PHP RFC",
        url: "https://wiki.php.net/rfc/get-error-exception-handler",
      },
      {
        name: "PHP.Watch",
        url: "https://php.watch/versions/8.5/get_error_handler-get_exception_handler",
      },
    ],
  },
  {
    name: "locale_is_right_to_left()",
    description:
      "Functionality to determine if a given locale uses an RTL (Right-to-Left) script.",
    keywords: ["internationalization", "i18n"],
    added: "8.5",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP.Watch",
        url: "https://php.watch/versions/8.5/locale_is_right_to_left-Locale-isRightToleft",
      },
    ],
  },
  {
    name: "Locale::isRightToLeft()",
    description:
      "Functionality to determine if a given locale uses an RTL (Right-to-Left) script.",
    keywords: ["internationalization", "i18n"],
    added: "8.5",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP.Watch",
        url: "https://php.watch/versions/8.5/locale_is_right_to_left-Locale-isRightToleft",
      },
    ],
  },
  {
    name: "IntlListFormatter class",
    description:
      'Provides locale-aware formatting for lists into human-readable lists of "and"-lists, "or"-lists, or units.',
    keywords: [
      "internationalization",
      "i18n",
      "formatting",
      "strings",
      "arrays",
    ],
    added: "8.5",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP.Watch",
        url: "https://php.watch/versions/8.5/IntlListFormatter",
      },
    ],
  },
  {
    name: "max_memory_limit INI setting/directive",
    description:
      "Provides a way to set the maximum memory limit a single request is permitted to consume. When this limit is exceeded, the execution is halted.",
    keywords: ["memory", "settings"],
    added: "8.5",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP.Watch",
        url: "https://php.watch/versions/8.5/max_memory_limit",
      },
    ],
  },
  {
    name: "Non-canonical scalar type casts (boolean, double, integer, binary)",
    description:
      "Non-canonical cast names (boolean), (integer), (double), and (binary) have been deprecated since PHP 8.5. Use (bool), (int), (float), and (string) instead, respectively.",
    keywords: ["types", "casts", "coercion"],
    added: "4.0",
    deprecated: "8.5",
    removed: null,
    resources: [
      {
        name: "PHP.Watch",
        url: "https://php.watch/versions/8.5/boolean-double-integer-binary-casts-deprecated",
      },
      {
        name: "PHP RFC",
        url: "https://wiki.php.net/rfc/deprecations_php_8_5#deprecate_non-standard_cast_names",
      },
    ],
  },
  {
    name: "#[NoDiscard] annotation",
    description:
      "You can now mark a function with the `#[NoDiscard]` attribute, indicating that its return value must be used. If nothing happens with that return value, a warning will be triggered.",
    keywords: ["annotations"],
    added: "8.5",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Release Announcement",
        url: "https://www.php.net/releases/8.5/en.php#no-discard-attribute",
      },
      {
        name: "PHP RFC",
        url: "https://wiki.php.net/rfc/marking_return_value_as_important",
      },
    ],
  },
  {
    name: "Property Hooks",
    description:
      "Allows object properties to have getter and setter hooks/methods.",
    keywords: ["hooks", "getter", "setter", "objects", "properties"],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/migration84.new-features.php#migration84.new-features.core.property-hooks",
      },
      { name: "PHP RFC", url: "https://wiki.php.net/rfc/property-hooks" },
      {
        name: "Stitcher.io Blog",
        url: "https://stitcher.io/blog/new-in-php-84#property-hooks-rfc",
      },
      {
        name: "Ash Allen Design Blog",
        url: "https://ashallendesign.co.uk/blog/php-84-property-hooks",
      },
    ],
  },
  {
    name: "Asymmetric Property Visibility",
    description:
      "Object properties may now have their set visibility controlled separately from the get visibility.",
    keywords: ["objects", "getters", "setters", "properties"],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/migration84.new-features.php#migration84.new-features.core.asymmetric-property-visibility",
      },
      {
        name: "PHP RFC",
        url: "https://wiki.php.net/rfc/asymmetric-visibility-v2",
      },
      {
        name: "Stitcher.io Blog",
        url: "https://stitcher.io/blog/new-in-php-84#asymmetric-visibility-rfc",
      },
    ],
  },
  {
    name: "Lazy Objects",
    description:
      "It is now possible to create objects whose initialization is deferred until they are accessed.",
    keywords: ["objects", "initialization", "constructor"],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/migration84.new-features.php#migration84.new-features.core.lazy-objects",
      },
      { name: "PHP RFC", url: "https://wiki.php.net/rfc/lazy-objects" },
      {
        name: "Stitcher.io Blog",
        url: "https://stitcher.io/blog/new-in-php-84#lazy-objects-rfc",
      },
    ],
  },
  {
    name: "#[\\Deprecated] attribute",
    description:
      "The new Deprecated attribute can be used to mark functions, methods, and class constants as deprecated.",
    keywords: [],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/migration84.new-features.php#migration84.new-features.core.deprecated-attribute",
      },
    ],
  },
  {
    name: "request_parse_body() function",
    description:
      "Added `request_parse_body()` function that allows parsing RFC1867 (multipart) requests in non-POST HTTP requests.",
    keywords: [],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/migration84.new-features.php#migration84.new-features.core.rfc1867",
      },
      {
        name: "PHP Watch",
        url: "https://php.watch/versions/8.4/request_parse_body",
      },
    ],
  },
  {
    name: "`new` without parentheses",
    description:
      "New expressions with constructor arguments now allow chaining method calls, property accesses, etc. without enclosing the expression in parentheses.",
    keywords: [],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/migration84.new-features.php#migration84.new-features.core.new-chaining",
      },
      {
        name: "Stitcher.io Blog",
        url: "https://stitcher.io/blog/new-in-php-84#new-without-parentheses-rfc",
      },
      {
        name: "Stitcher.io Blog",
        url: "https://stitcher.io/blog/new-with-parentheses-php-84",
      },
      {
        name: "PHP RFC",
        url: "https://wiki.php.net/rfc/new_without_parentheses",
      },
    ],
  },
  {
    name: "Improved Debugging Info for WeakReference",
    description:
      "Getting the debug info for `WeakReference` will now also output the object it references, or `null` if the reference is no longer valid.",
    keywords: [],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/migration84.new-features.php#migration84.new-features.core.debug-weakref",
      },
    ],
  },
  {
    name: "Improved Debugging Info for Closure",
    description:
      "The output of `Closure::__debugInfo()` now includes the name, file, and line of the Closure.",
    keywords: [],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/migration84.new-features.php#migration84.new-features.core.debug-closure",
      },
    ],
  },
  {
    name: "Defining Identical Symbols in Different Namespace Blocks",
    description:
      "Exiting a namespace now clears seen symbols. This allows using a symbol in a namespace block, even if a previous namespace block declared a symbol with the same name.",
    keywords: [],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/migration84.new-features.php#migration84.new-features.core.multiple-namespaces-symbols",
      },
    ],
  },
  {
    name: "curl_version() feature_list support",
    description:
      "`curl_version()` returns an additional `feature_list` value, which is an associative array of all known cURL features, and whether they are supported (`true`) or not (`false`).",
    keywords: [],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/migration84.new-features.php#migration84.new-features.curl",
      },
      {
        name: "PHP Watch",
        url: "https://php.watch/versions/8.4/curl_version-feature_list",
      },
    ],
  },
  {
    name: "CURL_HTTP_VERSION_3 and CURL_HTTP_VERSION_3ONLY constants for HTTP/3 support",
    description:
      "Added `CURL_HTTP_VERSION_3` and `CURL_HTTP_VERSION_3ONLY` constants as available options for `CURLOPT_HTTP_VERSION`.",
    keywords: ["http3", "quic"],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/migration84.new-features.php#migration84.new-features.curl",
      },
      {
        name: "PHP Watch",
        url: "https://php.watch/versions/8.4/CURL_HTTP_VERSION_3-CURL_HTTP_VERSION_3ONLY",
      },
    ],
  },
  {
    name: "CURLOPT_PREREQFUNCTION option",
    description:
      "Added `CURLOPT_PREREQFUNCTION` as a cURL option that accepts a callable to be called after the connection is made, but before the request is sent",
    keywords: [],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/migration84.new-features.php#migration84.new-features.curl",
      },
    ],
  },
  {
    name: "CURLOPT_SERVER_RESPONSE_TIMEOUT option",
    description:
      "Added `CURLOPT_SERVER_RESPONSE_TIMEOUT`, which was formerly known as `CURLOPT_FTP_RESPONSE_TIMEOUT`. Both constants hold the same value.",
    keywords: [],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/migration84.new-features.php#migration84.new-features.curl",
      },
    ],
  },
  {
    name: "CURLOPT_DEBUGFUNCTION option",
    description:
      "Added `CURLOPT_DEBUGFUNCTION` as a cURL option that accepts a callable that gets called during the request lifetime.",
    keywords: ["debugging"],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/migration84.new-features.php#migration84.new-features.curl",
      },
    ],
  },
  {
    name: "CURLOPT_BINARYTRANSFER deprecated",
    description: "",
    keywords: [],
    added: "5.6",
    deprecated: 8.4,
    removed: null,
    resources: [
      {
        name: "PHP Watch",
        url: "https://php.watch/versions/8.4/CURLOPT_BINARYTRANSFER-deprecated",
      },
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/migration84.deprecated.php#migration84.deprecated.core.curl",
      },
    ],
  },
  {
    name: "Dom namespace",
    description:
      "Added the `Dom` namespace with new classes as counterparts to the existing `DOM` classes (e.g. `DomNode` is the new `DOMNode`). These classes are compatible with HTML 5 and are WHATWG spec-compliant.",
    keywords: ["HTML5"],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/migration84.new-features.php#migration84.new-features.dom",
      },
    ],
  },
  {
    name: "DOMNode::compareDocumentPosition()",
    description:
      "`DOMNode::compareDocumentPosition()` with its associated constants",
    keywords: ["HTML"],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/migration84.new-features.php#migration84.new-features.dom",
      },
    ],
  },
  {
    name: "Intl: NumberFormatter::ROUND_HALFODD",
    description:
      "Added the `NumberFormatter::ROUND_HALFODD` to complement the existing `NumberFormatter::ROUND_HALFEVEN` functionality",
    keywords: ["internationalization", "localization", "i18n", "formatting"],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/migration84.new-features.php#migration84.new-features.intl",
      },
    ],
  },
  {
    name: "OpenSSL: support for Curve25519 + Curve448 based keys",
    description:
      "Added support for Curve25519 + Curve448 based keys. Specifically x25519, ed25519, x448 and ed448 fields are supported.",
    keywords: ["security", "encryption", "cryptography"],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/migration84.new-features.php#migration84.new-features.openssl",
      },
    ],
  },
  {
    name: "OpenSSL: PASSWORD_ARGON2 password hashing",
    description:
      "Implement `PASSWORD_ARGON2` password hashing. Requires OpenSSL 3.2 and NTS build.",
    keywords: ["security", "encryption", "cryptography"],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/migration84.new-features.php#migration84.new-features.openssl",
      },
    ],
  },
  {
    name: "PCRE2 Regular Expressions",
    description:
      "The bundled pcre2lib has been updated, enabling new patterns and modifiers.",
    keywords: ["regex", "case", "assertions", "perl"],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/migration84.new-features.php#migration84.new-features.pcre",
      },
      {
        name: "PHP Watch",
        url: "https://php.watch/versions/8.4/pcre2-regexp-syntax-changes",
      },
    ],
  },
  {
    name: "ReflectionClass improvements in PHP 8.4",
    description:
      "Multiple new methods and constants which are related to the lazy objects feature have been added, plus other small additions.",
    keywords: [],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/migration84.new-features.php#migration84.new-features.reflection",
      },
    ],
  },
  {
    name: "bcceil()",
    description: "",
    keywords: [],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/migration84.new-functions.php#migration84.new-functions.bcmath",
      },
    ],
  },
  {
    name: "bcdivmod()",
    description: "",
    keywords: [],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/migration84.new-functions.php#migration84.new-functions.bcmath",
      },
      { name: "PHP Watch", url: "https://php.watch/versions/8.4/bcdivmod" },
    ],
  },
  {
    name: "bcfloor()",
    description: "",
    keywords: [],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/migration84.new-functions.php#migration84.new-functions.bcmath",
      },
    ],
  },
  {
    name: "bcround()",
    description: "",
    keywords: [],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/migration84.new-functions.php#migration84.new-functions.bcmath",
      },
    ],
  },
  {
    name: "DateTime::createFromTimestamp() and DateTimeImmutable::createFromTimestamp()",
    description:
      "The `DateTime` and `DateTimeImmutable` classes in PHP 8.4 have a new method named `createFromTimeStamp` creates an instance from a given UNIX timestamp as an integer or a float value.",
    keywords: [],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Watch",
        url: "https://php.watch/versions/8.4/datetime-createFromTimestamp",
      },
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/migration84.new-functions.php#migration84.new-functions.date",
      },
    ],
  },
  {
    name: "DateTime::getMicrosecond() and DateTimeImmutable::getMicrosecond()",
    description:
      "The `DateTime` and `DateTimeImmutable` classes in PHP 8.4 and later support `getMicrosecond` and `setMicrosecond` methods to get and set the microsecond amount of the `DateTime`/`DateTimeImmutable` objects.",
    keywords: [],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Watch",
        url: "https://php.watch/versions/8.4/date-datetime-get-setMicrosecond",
      },
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/migration84.new-functions.php#migration84.new-functions.date",
      },
    ],
  },
  {
    name: "DateTime::setMicrosecond() and DateTimeImmutable::setMicrosecond()",
    description:
      "The `DateTime` and `DateTimeImmutable` classes in PHP 8.4 and later support `getMicrosecond` and `setMicrosecond` methods to get and set the microsecond amount of the `DateTime`/`DateTimeImmutable` objects.",
    keywords: [],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Watch",
        url: "https://php.watch/versions/8.4/date-datetime-get-setMicrosecond",
      },
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/migration84.new-functions.php#migration84.new-functions.date",
      },
    ],
  },
  {
    name: "DOMXPath::quote()",
    description:
      "`DOMXPath::quote` — Quotes a string for use in an XPath expression",
    keywords: ["HTML", "XML"],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/domxpath.quote.php",
      },
    ],
  },
  {
    name: "IntlDateFormatter::getIanaID()",
    description:
      "The Intl extension in PHP 8.4 provides a new function named `intltz_get_iana_id` and a new static method `IntlTimeZone::getIanaID()` that returns the IANA time zone ID for a given timezone identifier.",
    keywords: ["internationalization", "localization", "i18n", "formatting"],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Watch",
        url: "https://php.watch/versions/8.4/intltz_get_iana_id-IntlTimeZone-getCanonicalID",
      },
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/migration84.new-functions.php#migration84.new-functions.intl",
      },
    ],
  },
  {
    name: "intltz_get_iana_id()",
    description:
      "The Intl extension in PHP 8.4 provides a new function named `intltz_get_iana_id` and a new static method `IntlTimeZone::getIanaID()` that returns the IANA time zone ID for a given timezone identifier.",
    keywords: ["internationalization", "localization", "i18n", "formatting"],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Watch",
        url: "https://php.watch/versions/8.4/intltz_get_iana_id-IntlTimeZone-getCanonicalID",
      },
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/migration84.new-functions.php#migration84.new-functions.intl",
      },
    ],
  },
  {
    name: "IntlDateFormatter::parseToCalendar()",
    description: "",
    keywords: ["internationalization", "localization", "i18n", "formatting"],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/migration84.new-functions.php#migration84.new-functions.intl",
      },
    ],
  },
  {
    name: "SpoofChecker::setAllowedChars()",
    description: "",
    keywords: [],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/migration84.new-functions.php#migration84.new-functions.intl",
      },
    ],
  },
  {
    name: "grapheme_str_split()",
    description:
      "Split a string into an array with support for grapheme cluster byte characters.",
    keywords: [],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/function.grapheme-str-split.php",
      },
      {
        name: "PHP Watch",
        url: "https://php.watch/versions/8.4/grapheme_str_split",
      },
    ],
  },
  {
    name: "mb_ucfirst()",
    description: "Make a string's first character uppercase (multi-byte safe).",
    keywords: [],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/function.mb-ucfirst.php",
      },
      {
        name: "PHP Watch",
        url: "https://php.watch/versions/8.4/mb_ucfirst-mb_ucfirst",
      },
    ],
  },
  {
    name: "mb_lcfirst()",
    description: "Make a string's first character lowercase (multi-byte safe).",
    keywords: [],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/function.mb-lcfirst.php",
      },
      {
        name: "PHP Watch",
        url: "https://php.watch/versions/8.4/mb_ucfirst-mb_ucfirst",
      },
    ],
  },
  {
    name: "mb_rtrim()",
    description:
      "Strip whitespace (or other characters) from the end of a string (multi-byte safe).",
    keywords: [],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/function.mb-rtrim.php",
      },
      {
        name: "PHP Watch",
        url: "https://php.watch/versions/8.4/mb_trim-mb_ltrim-mb_rtrim",
      },
    ],
  },
  {
    name: "mb_ltrim()",
    description:
      "Strip whitespace (or other characters) from the beginning of a string (multi-byte safe).",
    keywords: [],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/function.mb-ltrim.php",
      },
      {
        name: "PHP Watch",
        url: "https://php.watch/versions/8.4/mb_trim-mb_ltrim-mb_rtrim",
      },
    ],
  },
  {
    name: "mb_trim()",
    description:
      "Strip whitespace (or other characters) from the beginning and end of a string (multi-byte safe).",
    keywords: [],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/function.mb-trim.php",
      },
      {
        name: "PHP Watch",
        url: "https://php.watch/versions/8.4/mb_trim-mb_ltrim-mb_rtrim",
      },
    ],
  },
  {
    name: "http_get_last_response_headers()",
    description:
      "PHP 8.4 adds the function `http_get_last_response_headers` that gets the HTTP headers of the last HTTP wrapper response. This can replace the historical `$http_response_header` variable.",
    keywords: [],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Watch",
        url: "https://php.watch/versions/8.4/http_get-clear_last_response_headers",
      },
    ],
  },
  {
    name: "http_clear_last_response_headers()",
    description:
      "PHP 8.4 adds the function `http_clear_last_response_headers` that clears the HTTP headers of the last HTTP wrapper response. This can replace the historical `$http_response_header` variable.",
    keywords: [],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Watch",
        url: "https://php.watch/versions/8.4/http_get-clear_last_response_headers",
      },
    ],
  },
  {
    name: "array_all()",
    description: "Checks if all array elements satisfy a callback function.",
    keywords: [],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/function.array-all.php",
      },
      { name: "PHP RFC", url: "https://wiki.php.net/rfc/array_find" },
      {
        name: "PHP Watch",
        url: "https://php.watch/versions/8.4/array_find-array_find_key-array_any-array_all",
      },
      {
        name: "Stitcher.io Blog",
        url: "https://stitcher.io/blog/new-in-php-84#array_find-rfc",
      },
    ],
  },
  {
    name: "array_any()",
    description:
      "Checks if at least one array element satisfies a callback function.",
    keywords: [],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/function.array-any.php",
      },
      { name: "PHP RFC", url: "https://wiki.php.net/rfc/array_find" },
      {
        name: "PHP Watch",
        url: "https://php.watch/versions/8.4/array_find-array_find_key-array_any-array_all",
      },
      {
        name: "Stitcher.io Blog",
        url: "https://stitcher.io/blog/new-in-php-84#array_find-rfc",
      },
    ],
  },
  {
    name: "array_find()",
    description: "Returns the first element satisfying a callback function.",
    keywords: [],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/function.array-find.php",
      },
      { name: "PHP RFC", url: "https://wiki.php.net/rfc/array_find" },
      {
        name: "PHP Watch",
        url: "https://php.watch/versions/8.4/array_find-array_find_key-array_any-array_all",
      },
      {
        name: "Stitcher.io Blog",
        url: "https://stitcher.io/blog/array-find-in-php-84",
      },
    ],
  },
  {
    name: "array_find_key()",
    description:
      "Returns the key of the first element satisfying a callback function.",
    keywords: [],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/function.array-find-key.php",
      },
      { name: "PHP RFC", url: "https://wiki.php.net/rfc/array_find" },
      {
        name: "PHP Watch",
        url: "https://php.watch/versions/8.4/array_find-array_find_key-array_any-array_all",
      },
      {
        name: "Stitcher.io Blog",
        url: "https://stitcher.io/blog/array-find-in-php-84",
      },
    ],
  },
  {
    name: "Implicit Nullable Types (deprecation)",
    description:
      "A typed variable with a default null value would be made nullable automatically - this behaviour is now deprecated and will be removed in PHP 9.",
    keywords: [],
    added: "5.6",
    deprecated: "8.4",
    removed: null,
    resources: [
      {
        name: "Stitcher.io Blog",
        url: "https://stitcher.io/blog/new-in-php-84#implicit-nullable-types-deprecation",
      },
      {
        name: "PHP RFC",
        url: "https://wiki.php.net/rfc/deprecate-implicitly-nullable-types",
      },
      {
        name: "PHP Watch",
        url: "https://php.watch/versions/8.4/implicitly-marking-parameter-type-nullable-deprecated",
      },
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/migration84.deprecated.php#migration84.deprecated.core.implicitly-nullable-parameter",
      },
    ],
  },
  {
    name: "DOM HTML5 support",
    description:
      "PHP 8.4 adds a `DomHTMLDocument` class which is able to parse HTML5 code properly. The old `DOMDocument` class is still available for backwards compatibility.",
    keywords: [],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Manual",
        url: "https://www.php.net/manual/en/migration84.new-features.php#migration84.new-features.dom",
      },
      {
        name: "Stitcher.io Blog",
        url: "https://stitcher.io/blog/new-in-php-84#new-html5-support-rfc",
      },
      {
        name: "Stitcher.io Blog",
        url: "https://stitcher.io/blog/html-5-in-php-84",
      },
    ],
  },
  {
    name: "JIT changes",
    description:
      "PHP 8.4 changes the way the JIT is enabled to use `opcache.jit=disable`",
    keywords: [],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      { name: "PHP RFC", url: "https://wiki.php.net/rfc/jit_config_defaults" },
      {
        name: "Stitcher.io Blog",
        url: "https://stitcher.io/blog/new-in-php-84#jit-changes-rfc",
      },
    ],
  },
  {
    name: "Sodium: AEGIS-128L and AEGIS256 support",
    description:
      "The Sodium extension in PHP 8.4 supports AEGIS-128L and AEGIS256 encryption algorithms if the Sodium extension is compiled with libsodium 1.0.19 or later.",
    keywords: ["security", "encryption", "cryptography"],
    added: "8.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Watch",
        url: "https://php.watch/versions/8.4/sodium-aegis-encryption-support",
      },
    ],
  },
  {
    name: "str_increment",
    description: "Increment an alphanumeric string.",
    keywords: ["string", "number"],
    added: "8.3",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "str_increment (php.net)",
        url: "https://www.php.net/manual/en/function.str-increment.php",
      },
    ],
  },
  {
    name: "str_decrement",
    description: "Decrement an alphanumeric string.",
    keywords: ["string", "number"],
    added: "8.3",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "str_decrement (php.net)",
        url: "https://www.php.net/manual/en/function.str-decrement.php",
      },
    ],
  },
  {
    name: "mb_str_pad",
    description: "The mbstring equivalent of `str_pad`.",
    keywords: ["string", "mbstring", "multibyte"],
    added: "8.3",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "RFC: mb_str_pad",
        url: "https://wiki.php.net/rfc/mb_str_pad",
      },
      {
        name: "New mb_str_pad function - Stitcher.io",
        url: "https://stitcher.io/blog/new-in-php-83#new-mb_str_pad-function-rfc",
      },
    ],
  },
  {
    name: "Anonymous readonly classes",
    description: "Anonymous classes can now be marked as readonly.",
    keywords: ["objects", "classes", "readonly"],
    added: "8.3",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Anonymous readonly classes - Stitcher.io",
        url: "https://stitcher.io/blog/new-in-php-83#anonymous-readonly-classes-upgrading",
      },
    ],
  },
  {
    name: "#[Override] attribute",
    description:
      "Mark a method as overriding a parent method using the #[Override] attribute.",
    keywords: ["objects", "methods", "inheritance", "attributes"],
    added: "8.3",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "RFC: Marking overridden methods",
        url: "https://wiki.php.net/rfc/marking_overriden_methods",
      },
      {
        name: "#[Override] attribute - Stitcher.io",
        url: "https://stitcher.io/blog/new-in-php-83#%23%5Boverride%5D-attribute-rfc",
      },
    ],
  },
  {
    name: "Reinitializing readonly properties when cloning objects",
    description:
      "PHP 8.3 adds the possibility of overwriting readonly property values while cloning an object.",
    keywords: ["objects", "properties", "readonly", "clone"],
    added: "8.3",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "RFC: Readonly amendments",
        url: "https://wiki.php.net/rfc/readonly_amendments",
      },
      {
        name: "Readonly amendments - Stitcher.io",
        url: "https://stitcher.io/blog/new-in-php-83#readonly-amendments-rfc",
      },
      {
        name: "Cloning readonly properties in PHP 8.3 - Stitcher.io",
        url: "https://stitcher.io/blog/cloning-readonly-properties-in-php-83",
      },
    ],
  },
  {
    name: "Randomizer::nextFloat",
    description:
      "Generates a random float between 0 and 1, where 1 is excluded.",
    keywords: ["random", "randomizer", "floats", "numbers"],
    added: "8.3",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "RFC: Randomizer Additions",
        url: "https://wiki.php.net/rfc/randomizer_additions",
      },
      {
        name: "Randomizer additions - Stitcher.io",
        url: "https://stitcher.io/blog/new-in-php-83#randomizer-additions-rfc",
      },
      {
        name: "Random extension: New RandomRandomizer::getFloat() and nextFloat() methods - PHP.Watch",
        url: "https://php.watch/versions/8.3/Randomizer-getFloat-nextFloat",
      },
    ],
  },
  {
    name: "Randomizer::getFloat",
    description: "Generate a random float value.",
    keywords: ["random", "randomizer", "floats", "numbers"],
    added: "8.3",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "RFC: Randomizer Additions",
        url: "https://wiki.php.net/rfc/randomizer_additions",
      },
      {
        name: "Randomizer additions - Stitcher.io",
        url: "https://stitcher.io/blog/new-in-php-83#randomizer-additions-rfc",
      },
      {
        name: "Random extension: New RandomRandomizer::getFloat() and nextFloat() methods - PHP.Watch",
        url: "https://php.watch/versions/8.3/Randomizer-getFloat-nextFloat",
      },
    ],
  },
  {
    name: "Randomizer::getBytesFromString",
    description:
      "Generate a string with a given length that consists of randomly selected bytes from a given string.",
    keywords: ["random", "randomizer"],
    added: "8.3",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "RFC: Randomizer Additions",
        url: "https://wiki.php.net/rfc/randomizer_additions",
      },
      {
        name: "Randomizer additions - Stitcher.io",
        url: "https://stitcher.io/blog/new-in-php-83#randomizer-additions-rfc",
      },
      {
        name: "Random extension: New RandomRandomizer::getBytesFromString method - PHP.Watch",
        url: "https://php.watch/versions/8.3/Randomizer-getBytesFromString",
      },
    ],
  },
  {
    name: "Dynamic class constant and enum fetch with MyClass::{$constName}",
    description:
      "PHP 8.3 and later supports fetching class constants and Enum objects with a variable name using `MyClass::{$constName}`",
    keywords: ["constants", "enums"],
    added: "8.3",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "RFC: Dynamic class constant fetch",
        url: "https://wiki.php.net/rfc/dynamic_class_constant_fetch",
      },
      {
        name: "Dynamic class constant fetch - Stitcher.io",
        url: "https://stitcher.io/blog/new-in-php-83#dynamic-class-constant-fetch-rfc",
      },
      {
        name: "Dynamic class constant and Enum member fetch support - PHP.Watch",
        url: "https://php.watch/versions/8.3/dynamic-class-const-enum-member-syntax-support",
      },
    ],
  },
  {
    name: "json_validate",
    description:
      "Returns true if the string passed contains a valid json, otherwise returns false.",
    keywords: ["JSON", "validation"],
    added: "8.3",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "RFC: json_validate",
        url: "https://wiki.php.net/rfc/json_validate",
      },
      {
        name: "The new json_validate() function - Stitcher.io",
        url: "https://stitcher.io/blog/new-in-php-83#the-new-json_validate()-function-rfc",
      },
      {
        name: "Added json_validate function - PHP.Watch",
        url: "https://php.watch/versions/8.3/json_validate",
      },
    ],
  },
  {
    name: "Typed Class Constants",
    description:
      "PHP 8.3 and later support declaring a type for PHP Class constants.",
    keywords: ["types", "typehints", "constants", "classes"],
    added: "8.3",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "RFC: Typed class constants",
        url: "https://wiki.php.net/rfc/typed_class_constants",
      },
      {
        name: "Typed Class Constants - PHP.Watch",
        url: "https://php.watch/versions/8.3/typed-constants",
      },
      {
        name: "Typed class constants - Stitcher.io",
        url: "https://stitcher.io/blog/new-in-php-83#typed-class-constants-rfc",
      },
    ],
  },
  {
    name: "openssl_cipher_key_length",
    description: "Gets the cipher key length",
    keywords: ["openssl", "encryption", "security", "ssl"],
    added: "8.2",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Docs: openssl_cipher_key_length",
        url: "https://www.php.net/manual/en/function.openssl-cipher-key-length.php",
      },
    ],
  },
  {
    name: "sodium_crypto_stream_xchacha20_xor_ic",
    description:
      "Encrypts a message using a nonce and a secret key (no authentication)",
    keywords: ["sodium", "encryption", "security", "crypto", "cryptography"],
    added: "8.2",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Docs: sodium_crypto_stream_xchacha20_xor_ic",
        url: "https://www.php.net/manual/en/function.sodium-crypto-stream-xchacha20-xor-ic.php",
      },
    ],
  },
  {
    name: "libxml_get_external_entity_loader",
    description:
      "Get external entity loader previously installed by libxml_set_external_entity_loader().",
    keywords: ["xml"],
    added: "8.2",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Docs: libxml_get_external_entity_loader",
        url: "https://www.php.net/manual/en/function.libxml-get-external-entity-loader.php",
      },
    ],
  },
  {
    name: "libxml_get_external_entity_loader",
    description:
      "Get external entity loader previously installed by libxml_set_external_entity_loader().",
    keywords: ["xml"],
    added: "8.2",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Docs: libxml_get_external_entity_loader",
        url: "https://www.php.net/manual/en/function.libxml-get-external-entity-loader.php",
      },
    ],
  },
  {
    name: "ini_parse_quantity",
    description:
      "Returns the interpreted size in bytes on success from an ini shorthand.",
    keywords: ["ini", "php.ini"],
    added: "8.2",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Docs: ini_parse_quantity",
        url: "https://www.php.net/manual/en/function.ini-parse-quantity.php",
      },
    ],
  },
  {
    name: "curl_upkeep",
    description: "Performs any connection upkeep checks.",
    keywords: ["curl", "connection", "http"],
    added: "8.2",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Docs: curl_upkeep",
        url: "https://www.php.net/manual/en/function.curl_upkeep.php",
      },
    ],
  },
  {
    name: "ReflectionMethod::hasPrototype",
    description: "Returns whether a method has a prototype.",
    keywords: ["reflection", "functions", "methods"],
    added: "8.2",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Docs: ReflectionMethod::hasPrototype",
        url: "https://www.php.net/manual/en/reflectionmethod.hasprototype.php",
      },
    ],
  },
  {
    name: "ReflectionFunction::isAnonymous",
    description: "Checks if a function is anonymous.",
    keywords: ["reflection", "functions"],
    added: "8.2",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Docs: ReflectionFunction::isAnonymous",
        url: "https://www.php.net/manual/en/reflectionfunction.isanonymous.php",
      },
    ],
  },
  {
    name: "ZipArchive::clearError",
    description: "Clear the status error message, system and/or zip messages",
    keywords: ["zip", "errors"],
    added: "8.2",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Docs: ZipArchive::clearError",
        url: "https://www.php.net/manual/en/ziparchive.clearerror.php",
      },
    ],
  },
  {
    name: "ZipArchive::getStreamName",
    description: "Get a file handler to the entry defined by its name.",
    keywords: ["zip", "streams"],
    added: "8.2",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Docs: ZipArchive::getStreamName",
        url: "https://www.php.net/manual/en/ziparchive.getstreamname.php",
      },
    ],
  },
  {
    name: "ZipArchive::getStreamIndex",
    description: "Get a file handler to the entry defined by its index.",
    keywords: ["zip", "streams"],
    added: "8.2",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Docs: ZipArchive::getStreamIndex",
        url: "https://www.php.net/manual/en/ziparchive.getstreamindex.php",
      },
    ],
  },
  {
    name: "New mysqli_execute_query function and mysqli::execute_query method.",
    description:
      "In PHP 8.2, the MySQLi extension provides a more straight-forward approach to prepare, bind, execute, and retrieve results from SQL.",
    keywords: ["mysql", "mysqli", "extensions", "database"],
    added: "8.2",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Docs: mysqli_execute_query",
        url: "https://www.php.net/manual/en/mysqli.execute-query.php",
      },
      {
        name: "PHP Watch",
        url: "https://php.watch/versions/8.2/mysqli_execute_query",
      },
    ],
  },
  {
    name: "Constants in traits",
    description: "You can now use constants in traits.",
    keywords: ["constants", "const", "traits", "classes"],
    added: "8.2",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Announcement (php.net)",
        url: "https://www.php.net/releases/8.2/en.php#constants_in_traits",
      },
      {
        name: "(RFC) Constants in Traits",
        url: "https://wiki.php.net/rfc/constants_in_traits",
      },
      {
        name: "What's new in PHP 8.2 (stitcher.io)",
        url: "https://stitcher.io/blog/new-in-php-82#constants-in-traits-rfc",
      },
    ],
  },
  {
    name: "New 'Random' extension",
    description:
      "a new random number generator that fixes a lot of problems with the previous one.",
    keywords: ["random", "randomizer", "rng", "number", "numbers"],
    added: "8.2",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Announcement (php.net)",
        url: "https://www.php.net/releases/8.2/en.php#random_extension",
      },
      {
        name: "(RFC) Random Extension 5.x",
        url: "https://wiki.php.net/rfc/rng_extension",
      },
      {
        name: "(RFC) Random Extension Improvement",
        url: "https://wiki.php.net/rfc/random_extension_improvement",
      },
      {
        name: "What's new in PHP 8.2 (stitcher.io)",
        url: "https://stitcher.io/blog/new-in-php-82#new-random-extension-rfc",
      },
    ],
  },
  {
    name: "Disjunctive Normal Form types",
    description:
      "DNF types allow us to combine union and intersection types. Intersection types must be grouped with brackets. e.g. `(HasTitle&HasId)|null`",
    keywords: ["types", "typehints"],
    added: "8.2",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Announcement (php.net)",
        url: "https://www.php.net/releases/8.2/en.php#dnf_types",
      },
      {
        name: "(RFC) Disjunctive Normal Form Types",
        url: "https://wiki.php.net/rfc/dnf_types",
      },
      {
        name: "What's new in PHP 8.2 (stitcher.io)",
        url: "https://stitcher.io/blog/new-in-php-82#disjunctive-normal-form-types-rfc",
      },
    ],
  },
  {
    name: "Read-only classes",
    description:
      "Marking a class as read-only will implicitly mark all instance properties of a class as readonly. Furthermore, it will prevent the creation of dynamic properties.",
    keywords: ["readonly", "classes", "objects"],
    added: "8.2",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Announcement (php.net)",
        url: "https://www.php.net/releases/8.2/en.php#dnf_types",
      },
      {
        name: "(RFC) Readonly classes",
        url: "https://wiki.php.net/rfc/readonly_classes",
      },
      {
        name: "What's new in PHP 8.2 (stitcher.io)",
        url: "https://stitcher.io/blog/new-in-php-82#readonly-classes-rfc",
      },
    ],
  },
  {
    name: "null, true and false as standalone types",
    description:
      "null corresponds to PHP's unit type, i.e. the type which holds a single value. false is a literal type of type bool",
    keywords: ["types", "typehints", "booleans"],
    added: "8.2",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Announcement (php.net)",
        url: "https://www.php.net/releases/8.2/en.php#null_false_true_types",
      },
      {
        name: "(RFC) Allow null and false as standalone types",
        url: "https://wiki.php.net/rfc/null-false-standalone-types",
      },
      {
        name: "(RFC) Add true type",
        url: "https://wiki.php.net/rfc/true-type",
      },
      {
        name: "What's new in PHP 8.2 (stitcher.io)",
        url: "https://stitcher.io/blog/new-in-php-82#null-and-false-as-standalone-types-rfc",
      },
    ],
  },
  {
    name: "Reset peak memory usage function (memory_reset_peak_usage)",
    description:
      "Reset the peak memory usage returned by the <code>memory_get_peak_usage</code> function",
    keywords: ["memory", "functions", "memory_reset_peak_usage"],
    added: "8.2",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "memory_reset_peak_usage (php.net)",
        url: "https://www.php.net/manual/function.memory-reset-peak-usage.php",
      },
      {
        name: "Reset recorded peak memory usage: memory_reset_peak_usage",
        url: "https://php.watch/versions/8.2#memory_reset_peak_usage",
      },
    ],
  },
  {
    name: "Backtrace parameter redaction / New SensitiveParameter attribute",
    description:
      "Mark parameters as sensitive to exclude them from a backtrace using the new `#[\\SensitiveParameter]` attribute",
    keywords: [
      "sensitive",
      "debugging",
      "data",
      "security",
      "traces",
      "parameter",
      "attribute",
    ],
    added: "8.2",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "RFC (php.net)",
        url: "https://wiki.php.net/rfc/redact_parameters_in_back_traces",
      },
      {
        name: "Backtrace parameter redaction (PHP.Watch)",
        url: "https://php.watch/versions/8.2/backtrace-parameter-redaction",
      },
    ],
  },
  {
    name: "Fibers (Fiber class, Fiber exceptions)",
    description:
      "Lightweight concurrency for PHP. Fibers represent full-stack, interruptible functions. Fibers may be suspended from anywhere in the call-stack, pausing execution within the fiber until the fiber is resumed at a later time.",
    keywords: [
      "class",
      "types",
      "functionality",
      "concurrency",
      "interruptible",
      "functions",
    ],
    added: "8.1",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP.Watch Introduction to Fibers (php.watch)",
        url: "https://php.watch/versions/8.1/fibers",
      },
      {
        name: "Fibres overview and documentation (php.net)",
        url: "https://www.php.net/manual/en/language.fibers.php",
      },
    ],
  },
  {
    name: "xxHash algorithm",
    description:
      "xxHash is an extremely fast hashing algorithm that is not designed for cryptographic purposes, but provides excellent randomness and dispersion of output, and uniqueness of to minimize collisions",
    keywords: ["xxhash", "hash", "functions", "performance"],
    added: "8.1",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP.Watch xxHash hash algorithms support (php.watch)",
        url: "https://php.watch/versions/8.1/xxHash",
      },
      {
        name: "hash function documentation (php.net)",
        url: "https://www.php.net/manual/en/function.hash.php",
      },
      {
        name: "xxHash Website",
        url: "https://xxhash.com/",
      },
      {
        name: "xxHash Repository (github.com)",
        url: "https://github.com/Cyan4973/xxHash",
      },
    ],
  },
  {
    name: "Enums",
    description: "Enums are a way to define a set of named constants.",
    keywords: ["constants", "class", "classes"],
    added: "8.1",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Enums",
        url: "https://stitcher.io/blog/php-enums",
      },
    ],
  },
  {
    name: "Array unpacking with string keys",
    description:
      "e.g. <code>$result = ['a' => 0, ...$arrayA, ...$arrayB];</code>",
    keywords: ["spread", "unpacking", "arrays", "deconstruct"],
    added: "8.1",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "RFC (php.net)",
        url: "https://wiki.php.net/rfc/array_unpacking_string_keys",
      },
    ],
  },
  {
    name: "Readonly properties",
    description:
      "A property can be declared with the readonly modifier, which prevents modification of the property after initialization.",
    keywords: ["objects", "classes", "properties", "modifier"],
    added: "8.1",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Readonly properties (php.net)",
        url: "https://www.php.net/manual/en/language.oop5.properties.php#language.oop5.properties.readonly-properties",
      },
    ],
  },
  {
    name: "never type",
    description:
      "<code>never</code> is a return type indicating the function does not return.",
    keywords: ["types", "typehints", "return"],
    added: "8.1",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Readonly properties (php.net)",
        url: "https://www.php.net/manual/en/language.types.declarations.php#language.types.declarations.never",
      },
    ],
  },
  {
    name: "new in initializers",
    description:
      "Use <code>new</code> expressions inside parameter default values, attribute arguments, static variable initializers and global constant initializers.",
    keywords: ["new", "objects"],
    added: "8.1",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "new in initializers (stitcher.io)",
        url: "https://stitcher.io/blog/php-81-new-in-initializers",
      },
    ],
  },
  {
    name: "First-class callable syntax ",
    description:
      "The first class callable syntax is introduced as of PHP 8.1.0, as a way of creating anonymous functions from callable.",
    keywords: ["closures"],
    added: "8.1",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "First class callable syntax (php.net)",
        url: "https://www.php.net/manual/en/functions.first_class_callable_syntax.php",
      },
    ],
  },
  {
    name: "Intersection types",
    description:
      "An intersection type declaration enforces that a value must belong to all of the declared types.",
    keywords: ["types", "typehints", "declarations"],
    added: "8.1",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Intersection types (php.net)",
        url: "https://www.php.net/manual/en/language.types.declarations.php#language.types.declarations.composite.intersection",
      },
      {
        name: "Intersection types (PHP.Watch)",
        url: "https://php.watch/versions/8.1/intersection-types",
      },
    ],
  },
  {
    name: "array_is_list",
    description:
      "Checks whether a given array is a list. An array is considered a list if its keys consist of consecutive numbers from 0. This is useful when JSON encoding is involved.",
    keywords: ["functions", "helpers", "arrays", "utilities", "json"],
    added: "8.1",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "array_is_list (php.net)",
        url: "https://www.php.net/manual/fr/function.array-is-list.php",
      },
    ],
  },
  {
    name: "Attributes",
    description:
      "Attributes, also known as annotations in many other languages, can be used to add metadata to classes, methods, variables and what not; in a structured way. Like docblocks, but recognised properly by PHP.",
    keywords: [
      "annotations",
      "docblocks",
      "documentation",
      "metadata",
      "reflection",
    ],
    added: "8.0",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Attributes (php.net)",
        url: "https://www.php.net/manual/en/language.attributes.overview.php",
      },
      {
        name: "Attributes (stitcher.io)",
        url: "https://stitcher.io/blog/attributes-in-php-8",
      },
    ],
  },
  {
    name: "Union types",
    description:
      "A union type declaration accepts values of multiple different simple types, rather than a single one. Also referred to as composite types.",
    keywords: ["types", "typehints", "declarations", "composite type"],
    added: "8.0",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Union types (php.net)",
        url: "https://www.php.net/manual/en/language.types.declarations.php#language.types.declarations.composite.union",
      },
    ],
  },
  {
    name: "Constructor promotion",
    description:
      "Constructor parameters may be promoted to correspond to an object property.",
    keywords: ["parameters", "properties", "classes", "promoted"],
    added: "8.0",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Constructor promotion (php.net)",
        url: "https://www.php.net/manual/en/language.oop5.decon.php#language.oop5.decon.constructor.promotion",
      },
    ],
  },
  {
    name: "match expression",
    description:
      "<code>match</code> is like <code>switch</code>, but returns a value.",
    keywords: ["control", "structures", "switch", "conditionals"],
    added: "8.0",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Match expression (php.net)",
        url: "https://www.php.net/manual/en/control-structures.match.php",
      },
    ],
  },
  {
    name: "Named arguments",
    description:
      "Named arguments allow passing arguments to a function based on the parameter name, rather than the parameter position.",
    keywords: ["parameters", "call", "functions"],
    added: "8.0",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Named arguments (php.net)",
        url: "https://www.php.net/manual/en/functions.arguments.php#functions.named-arguments",
      },
    ],
  },
  {
    name: "Nullsafe operator",
    description: `Nullsafe operator allows you to access properties and methods of nullable objects.

      e.g. \`$country = $session?->user?->getAddress()?->country;</$country>\``,
    keywords: ["null"],
    added: "8.0",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Nullsafe operator (stitcher.io)",
        url: "https://stitcher.io/blog/php-8-nullsafe-operator",
      },
    ],
  },
  {
    name: "str_contains",
    description: "Determine if a string contains a given substring",
    keywords: ["functions", "helpers", "strings", "utilities", "utils"],
    added: "8.0",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "str_contains (php.net)",
        url: "https://www.php.net/manual/en/function.str-contains.php",
      },
    ],
  },
  {
    name: "str_starts_with",
    description: "Check if a string starts with a given substring",
    keywords: ["functions", "helpers", "strings", "utilities", "utils"],
    added: "8.0",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "str_starts_with (php.net)",
        url: "https://www.php.net/manual/en/function.str-starts-with.php",
      },
    ],
  },
  {
    name: "str_ends_with",
    description: "Check if a string ends with a given substring",
    keywords: ["functions", "helpers", "strings", "utilities", "utils"],
    added: "8.0",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "str_ends_with (php.net)",
        url: "https://www.php.net/manual/en/function.str-ends-with.php",
      },
    ],
  },
  {
    name: "Throw expression",
    description:
      "The <code>throw</code> keyword is an expression, therefore an exception can be thrown in any expression context.",
    keywords: ["throw", "expression", "exceptions"],
    added: "8.0",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Exceptions (php.net)",
        url: "https://www.php.net/manual/en/language.exceptions.php",
      },
      {
        name: "RFC (php.net)",
        url: "https://wiki.php.net/rfc/throw_expression",
      },
    ],
  },
  {
    name: "mixed type",
    description:
      "`mixed` is equivalent to the union type `object|resource|array|string|int|float|bool|null`.",
    keywords: ["declarations", "typehints", "return", "types"],
    added: "8.0",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "mixed type (php.net)",
        url: "https://www.php.net/manual/en/language.types.declarations.php#language.types.declarations.mixed",
      },
      {
        name: "PHP 8.0: New mixed pseudo type (php.watch)",
        url: "PHP 8.0: New mixed pseudo type",
      },
    ],
  },
  {
    name: "Typed properties",
    description: "Class properties now support type declarations.",
    keywords: ["properties", "class", "types", "typehints"],
    added: "7.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Property type declarations (php.net)",
        url: "https://www.php.net/manual/en/language.oop5.properties.php#language.oop5.properties.typed-properties",
      },
      {
        name: "Typed properties in PHP 7.4 (stitcher.io)",
        url: "https://stitcher.io/blog/typed-properties-in-php-74",
      },
    ],
  },
  {
    name: "Arrow functions",
    description: `Arrow functions are a shorthand for anonymous functions:

      <code>fn (argument_list) => expr</code>.`,
    keywords: ["closures", "anonymous", "shorthand", "short"],
    added: "7.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Arrow functions (php.net)",
        url: "https://www.php.net/manual/en/functions.arrow.php",
      },
    ],
  },
  {
    name: "Array unpacking (numeric keys only)",
    description: "e.g. <code>$result = [0, …$arrayA, …$arrayB, 6, 7];</code>",
    keywords: ["spread", "unpacking", "arrays", "deconstruct"],
    added: "7.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "RFC (php.net)",
        url: "https://wiki.php.net/rfc/spread_operator_for_array",
      },
    ],
  },
  {
    name: "Null coalescing assignment operator",
    description: "e.g. `$data['date'] ??= new DateTime();`",
    keywords: ["operators", "assignment"],
    added: "7.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Other assignment operators (php.net)",
        url: "https://www.php.net/manual/en/language.operators.assignment.php#language.operators.assignment.other",
      },
      {
        name: " Null coalescing assignment operator (stitcher.io)",
        url: "https://stitcher.io/blog/new-in-php-74#null-coalescing-assignment-operator-rfc",
      },
    ],
  },
  {
    name: "Underscore as numeric separator",
    description:
      'An underscore "<code>_</code>" can be used in numeric literals to visually separate groups of digits.',
    keywords: ["numbers", "underscore", "literals"],
    added: "7.4",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Integers (php.net)",
        url: "https://www.php.net/manual/en/language.types.integer.php",
      },
      {
        name: "RFC (php.net)",
        url: "https://wiki.php.net/rfc/numeric_literal_separator",
      },
    ],
  },
  {
    name: "array_key_first()",
    description: "Gets the first key of an array",
    keywords: ["arrays", "functions", "helpers"],
    added: "7.3",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "array_key_first (php.net)",
        url: "https://www.php.net/manual/en/function.array-key-first.php",
      },
    ],
  },
  {
    name: "array_key_last()",
    description: "Gets the last key of an array",
    keywords: ["arrays", "functions", "helpers"],
    added: "7.3",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "array_key_last (php.net)",
        url: "https://www.php.net/manual/en/function.array-key-last.php",
      },
    ],
  },
  {
    name: "object type",
    description:
      "`object` is a generic type accepting any object. It can be used in both parameter and return types.",
    keywords: [
      "declarations",
      "typehints",
      "object",
      "return",
      "types",
      "parameters",
    ],
    added: "7.2",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "object type (php.net)",
        url: "https://www.php.net/manual/en/language.types.declarations.php",
      },
      {
        name: "object parameter and return type",
        url: "https://kinsta.com/blog/php-7-2/#argument-type-declarations",
      },
    ],
  },
  {
    name: "Password hashing with Argon2",
    description: "Argon2 has been added to the password hashing API</li>",
    keywords: ["password", "argon2", "security"],
    added: "7.2",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Password Hashing API (php.net)",
        url: "https://www.php.net/manual/en/book.password.php",
      },
      {
        name: "New features in PHP 7.2 (php.net)",
        url: "https://www.php.net/manual/en/migration72.new-features.php#migration72.new-features.pws-hashing-with-argon2",
      },
    ],
  },
  {
    name: "Extended string types for PDO",
    description:
      "PDO's string type has been extended to support the national character type when emulating prepares.",
    keywords: ["pdo", "SQL", "database"],
    added: "7.2",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP Data Objects (php.net)",
        url: "https://www.php.net/manual/en/book.pdo.php",
      },
      {
        name: "New features in PHP 7.2 (php.net)",
        url: "https://www.php.net/manual/en/migration72.new-features.php#migration72.new-features.pdo-extended-str-types",
      },
    ],
  },
  {
    name: "PDOStatement::debugDumpParams method updated to include SQL sent",
    description:
      "The PDOStatement::debugDumpParams() method has been updated to include the SQL being sent to the DB, where the full, raw query (including the replaced placeholders with their bounded values) will be shown. This has been added to aid with debugging emulated prepares.",
    keywords: ["pdo", "SQL", "database", "debugging"],
    added: "7.2",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PDOStatement::debugDumpParams",
        url: "https://www.php.net/manual/en/pdostatement.debugdumpparams.php",
      },
    ],
  },
  {
    name: "Unquoted strings",
    description:
      "Unquoted strings that are non-existent global constants are taken to be strings of themselves. This behaviour used to emit an `E_NOTICE`, but will now emit an `E_WARNING`. In the next major version of PHP, an Error exception will be thrown instead.",
    keywords: ["strings", "deprecated", "removed"],
    added: "0.0",
    deprecated: "7.2",
    removed: "8.0",
    resources: [
      {
        name: "PHP RFC: Deprecate and Remove Bareword (Unquoted) Strings",
        url: "https://wiki.php.net/rfc/deprecate-bareword-strings",
      },
    ],
  },
  {
    name: "png2wbmp",
    description: "png2wbmp — Convert PNG image file to WBMP image file",
    keywords: ["functions", "deprecated", "removed", "images", "conversion"],
    added: "4.0.5",
    deprecated: "7.2",
    removed: "8.0",
    resources: [
      {
        name: "png2wbmp (php.net)",
        url: "https://www.php.net/manual/en/function.png2wbmp.php",
      },
    ],
  },
  {
    name: "jpeg2wbmp",
    description: "jpeg2wbmp — Convert JPEG image file to WBMP image file",
    keywords: ["functions", "deprecated", "removed", "images", "conversion"],
    added: "4.0.5",
    deprecated: "7.2",
    removed: "8.0",
    resources: [
      {
        name: "jpeg2wbmp (php.net)",
        url: "https://www.php.net/manual/en/function.png2wbmp.php",
      },
    ],
  },
  {
    name: "INTL_IDNA_VARIANT_2003 variant",
    description:
      "The Intl extension has deprecated the INTL_IDNA_VARIANT_2003 variant, which is currently being used as the default for idn_to_ascii() and idn_to_utf8().",
    keywords: [
      "constants",
      "deprecated",
      "removed",
      "ascii",
      "utf8",
      "internationalization",
      "localization",
      "i18n",
    ],
    added: "0.0",
    deprecated: "7.2",
    removed: "8.0",
    resources: [
      {
        name: "INTL_IDNA_VARIANT_2003 variant",
        url: "https://www.php.net/manual/en/migration72.deprecated.php#migration72.deprecated.INTL_IDNA_VARIANT_2003-variant",
      },
    ],
  },
  {
    name: "__autoload function",
    description:
      "The __autoload() method has been deprecated because it is inferior to spl_autoload_register() (due to it not being able to chain autoloaders), and there is no interoperability between the two autoloading styles.",
    keywords: ["functions", "deprecated", "removed", "autoload"],
    added: "5.0",
    deprecated: "7.2",
    removed: "8.0",
    resources: [
      {
        name: "__autoload function",
        url: "https://www.php.net/manual/en/function.autoload.php",
      },
    ],
  },
  {
    name: "track_errors ini setting and $php_errormsg variable",
    description:
      "When the `track_errors` ini setting is enabled, a `$php_errormsg` variable is created in the local scope when a non-fatal error occurs. Given that the preferred way of retrieving such error information is by using `error_get_last()`, this feature has been deprecated.",
    keywords: ["settings", "deprecated", "removed", "php_errormsg"],
    added: "0.0",
    deprecated: "7.2",
    removed: "8.0",
    resources: [
      {
        name: "Deprecation notice",
        url: "https://www.php.net/manual/en/migration72.deprecated.php#migration72.deprecated.track_errors-and-php_errormsg",
      },
    ],
  },
  {
    name: "create_function function",
    description:
      "Given the security issues of this function (being a thin wrapper around eval()), this dated function has now been deprecated. The preferred alternative is to use anonymous functions.",
    keywords: ["functions", "deprecated", "removed", "eval"],
    added: "4.0.1",
    deprecated: "7.2",
    removed: "8.0",
    resources: [
      {
        name: "create_function",
        url: "https://www.php.net/manual/en/function.create-function.php",
      },
    ],
  },
  {
    name: "mbstring.func_overload ini setting",
    description:
      "Given the interoperability problems of string-based functions being used in environments with this setting enabled, it has now been deprecated.",
    keywords: ["settings", "deprecated", "removed", "mbstring"],
    added: "0.0",
    deprecated: "7.2",
    removed: "8.0",
    resources: [
      {
        name: "Deprecation notice",
        url: "https://www.php.net/manual/en/migration72.deprecated.php#migration72.deprecated.mbstringfunc_overload-ini-setting",
      },
    ],
  },
  {
    name: "(unset) cast",
    description:
      "Casting any expression to this type will always result in `null`, and so this superfluous casting type has now been deprecated.",
    keywords: ["types", "deprecated", "removed", "casting"],
    added: "0.0",
    deprecated: "7.2",
    removed: "8.0",
    resources: [
      {
        name: "Deprecation notice",
        url: "https://www.php.net/manual/en/migration72.deprecated.php#migration72.deprecated.unset-cast",
      },
    ],
  },
  {
    name: "parse_str() without a second argument",
    description:
      "Without the second argument to `parse_str()`, the query string parameters would populate the local symbol table. Given the security implications of this, using `parse_str()` without a second argument has now been deprecated. The function should always be used with two arguments, as the second argument causes the query string to be parsed into an array.",
    keywords: ["functions", "deprecated", "removed", "strings"],
    added: "4.0",
    deprecated: "7.2",
    removed: "8.0",
    resources: [
      {
        name: "parse_str",
        url: "https://www.php.net/manual/en/function.parse-str.php",
      },
      {
        name: "Deprecation notice",
        url: "https://www.php.net/manual/en/migration72.deprecated.php#migration72.deprecated.parse_str-no-second-arg",
      },
    ],
  },
  {
    name: "gmp_random() function",
    description:
      "This function generates a random number based upon a range that is calculated by an unexposed, platform-specific limb size. Because of this, the function has now been deprecated. The preferred way of generating a random number using the GMP extension is by gmp_random_bits() and gmp_random_range().",
    keywords: ["functions", "deprecated", "removed"],
    added: "4.0.4",
    deprecated: "7.2",
    removed: "8.0",
    resources: [
      {
        name: "gmp_random",
        url: "https://www.php.net/manual/en/function.gmp-random.php",
      },
      {
        name: "Deprecation notice",
        url: "https://www.php.net/manual/en/migration72.deprecated.php#migration72.deprecated.gmp_random-function",
      },
    ],
  },
  {
    name: "each() function",
    description:
      "This function is far slower at iteration than a normal foreach, and causes implementation issues for some language changes. It has therefore been deprecated.",
    keywords: [
      "functions",
      "deprecated",
      "removed",
      "arrays",
      "loops",
      "iteration",
    ],
    added: "4.0",
    deprecated: "7.2",
    removed: "8.0",
    resources: [
      {
        name: "each",
        url: "https://www.php.net/manual/en/function.each.php",
      },
    ],
  },
  {
    name: "assert() with a string argument",
    description:
      "Using assert() with a string argument required the string to be eval()'ed. Given the potential for remote code execution, using `assert()` with a string argument has now been deprecated in favour of using boolean expressions.",
    keywords: ["functions", "deprecated", "removed", "strings"],
    added: "4.0",
    deprecated: "7.2",
    removed: "8.0",
    resources: [
      {
        name: "assert",
        url: "https://www.php.net/manual/en/function.assert.php",
      },
    ],
  },
  {
    name: "$errcontext argument of error handlers",
    description:
      "The $errcontext argument contains all local variables of the error site. Given its rare usage, and the problems it causes with internal optimisations, it has now been deprecated. Instead, a debugger should be used to retrieve information on local variables at the error site.",
    keywords: ["errors", "deprecated", "removed"],
    added: "0.0",
    deprecated: "7.2",
    removed: "8.0",
    resources: [
      {
        name: "Deprecation notice",
        url: "https://www.php.net/manual/en/migration72.deprecated.php#migration72.deprecated.errcontext-arg-of-error-handlers",
      },
    ],
  },
  {
    name: "read_exif_data() function",
    description:
      "The `read_exif_data()` alias has been deprecated. The `exif_read_data()` function should be used instead.",
    keywords: ["functions", "deprecated", "removed", "images"],
    added: "4.0.1",
    deprecated: "7.2",
    removed: "8.0",
    resources: [
      {
        name: "read_exif_data",
        url: "https://www.php.net/manual/en/function.read-exif-data.php",
      },
    ],
  },
  {
    name: "Multi catch exception handling",
    description:
      "A catch block may specify multiple exceptions using the pipe (|) character",
    keywords: ["exceptions"],
    added: "7.1",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Exceptions (php.net)",
        url: "https://www.php.net/manual/en/language.exceptions.php",
      },
    ],
  },
  {
    name: "nullable type declarations",
    description:
      "Type declarations can be marked nullable by prefixing the type name with a question mark (?). This signifies that the value can be of the specified type or null.",
    keywords: ["declarations", "typehints", "return"],
    added: "7.1",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Nullable type (php.net)",
        url: "https://www.php.net/manual/en/language.types.declarations.php#language.types.declarations.nullable",
      },
    ],
  },
  {
    name: "void return type",
    description:
      "<code>void</code> is a return type indicating the function does not return a value.",
    keywords: ["declarations", "typehints", "return", "types"],
    added: "7.1",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "void return type (php.net)",
        url: "https://www.php.net/manual/en/language.types.declarations.php#language.types.declarations.return-only",
      },
    ],
  },
  {
    name: "Iterables / iterable pseudo-type",
    description:
      "`iterable` is a pseudo-type introduced in PHP 7.1. It accepts any array or object implementing the Traversable interface. Both of these types are iterable using foreach and can be used with yield from within a generator.",
    keywords: [
      "declarations",
      "typehints",
      "types",
      "arrays",
      "iterators",
      "traversable",
    ],
    added: "7.1",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Iterables (php.net)",
        url: "https://www.php.net/manual/en/language.types.iterable.php",
      },
    ],
  },
  {
    name: "Anonymous classes",
    description:
      "Anonymous classes can be created with <code>new class</code>. They're used for throw away objects.",
    keywords: ["closures", "anonymous", "class"],
    added: "7.0",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Anonymous classes (php.net)",
        url: "https://www.php.net/manual/en/migration70.new-features.php#migration70.new-features.anonymous-classes",
      },
    ],
  },
  {
    name: "Filtered unserialize()",
    description: `Filtered unserialize allows developers to specify which classes they expect data to unserialize into.

      For example:
            <code>$data = unserialize($foo, ["allowed_classes" => ["MyClass", "MyClass2"]]);</code>.

      This improves security greatly when using PHP serialization.`,
    keywords: ["unserialize", "security", "serialize"],
    added: "7.0",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "PHP 7 New features page (php.net)",
        url: "https://www.php.net/manual/en/migration70.new-features.php#migration70.new-features.filtered-unserialize",
      },
      {
        name: "Unserialize manual page (php.net)",
        url: "https://www.php.net/manual/en/function.unserialize.php",
      },
    ],
  },
  {
    name: "Group use declarations",
    description:
      "Classes, functions and constants being imported from the same namespace can be grouped together in a single use statement.",
    keywords: ["imports"],
    added: "7.0",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Group use declarations (php.net)",
        url: "https://www.php.net/manual/en/language.namespaces.importing.php#language.namespaces.importing.group",
      },
    ],
  },
  {
    name: "Null coalescing operator",
    description: "Use <code>??</code>",
    keywords: ["short", "shorthand", "null", "conditional", "operators"],
    added: "7.0",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Null coalescing operator (php.net)",
        url: "https://www.php.net/manual/en/language.operators.comparison.php#language.operators.comparison.coalesce",
      },
    ],
  },
  {
    name: "Return type declarations",
    description:
      "Return type declarations specify the type of the value that will be returned from a function",
    keywords: ["typehints", "types"],
    added: "7.0",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Return type declarations (php.net)",
        url: "https://www.php.net/manual/en/migration70.new-features.php#migration70.new-features.return-type-declarations",
      },
    ],
  },
  {
    name: "Spaceship operator",
    description: "Use <code><=></code> for comparisons for sorting",
    keywords: [
      "short",
      "shorthand",
      "spaceship",
      "space ship",
      "comparisons",
      "operators",
      "sorting",
    ],
    added: "7.0",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Spaceship operator (stitcher.io)",
        url: "https://stitcher.io/blog/shorthand-comparisons-in-php#spaceship-operator",
      },
    ],
  },
  {
    name: "Scalar type hints",
    description:
      "As of PHP 7, the scalar types (integers, floating point numbers, booleans and strings) can be used as type hints. This is in addition to being able to use classes, arrays and callables, which were already allowed.",
    keywords: ["types", "typehints", "typed"],
    added: "7.0",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "What is new in PHP 7?",
        url: "https://trimurtidev.in/what-is-new-in-php-7/",
      },
    ],
  },
  {
    name: "random_int",
    description:
      "Generates cryptographic random integers that are suitable for use where unbiased results are critical, such as when shuffling a deck of cards for a poker game.",
    keywords: [
      "randomness",
      "numbers",
      "functions",
      "integers",
      "cryptography",
      "security",
    ],
    added: "7.0",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "random_int (php.net)",
        url: "https://www.php.net/manual/en/function.random-int.php",
      },
    ],
  },
  {
    name: "random_bytes",
    description:
      " Generates an arbitrary length string of cryptographic random bytes that are suitable for cryptographic use, such as when generating salts, keys or initialization vectors. ",
    keywords: [
      "randomness",
      "numbers",
      "functions",
      "integers",
      "cryptography",
      "security",
    ],
    added: "7.0",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "random_bytes (php.net)",
        url: "https://www.php.net/manual/en/function.random-bytes.php",
      },
    ],
  },
  {
    name: "Variadic functions / methods (... operator)",
    description:
      "Variadic functions can now be implemented using the `...` operator, instead of relying on `func_get_args()`.",
    keywords: ["variadic", "argument", "parameter"],
    added: "5.6",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Variadic functions via ...",
        url: "https://www.php.net/manual/en/migration56.new-features.php#migration56.new-features.variadics",
      },
    ],
  },
  {
    name: "Splat operator / argument unpacking (... operator)",
    description:
      "The `...` operator, aka the splat operator or array unpacking operator",
    keywords: ["spread", "unpacking", "arrays", "splat"],
    added: "5.6",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Argument unpacking via ...",
        url: "https://www.php.net/manual/en/migration56.new-features.php#migration56.new-features.splat",
      },
    ],
  },
  {
    name: "Exponential operators ** and **=",
    description:
      "A right associative <code>**</code> operator has been added to support exponentiation, along with a <code>**=</code> shorthand assignment operator.",
    keywords: [
      "exponent",
      "exponentiation",
      "power",
      "pow",
      "math",
      "operators",
    ],
    added: "5.6",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Exponentiation via **",
        url: "https://www.php.net/manual/en/migration56.new-features.php#migration56.new-features.exponentiation",
      },
    ],
  },
  {
    name: "Shorthand Ternary (?:)",
    description: "Use of <code>?:</code> - actually added in PHP v5.3!",
    keywords: ["short", "shorthand", "ternary", "conditional", "operators"],
    added: "5.6",
    deprecated: null,
    removed: null,
    resources: [
      {
        name: "Shorthand ternary (stitcher.io)",
        url: "https://stitcher.io/blog/shorthand-comparisons-in-php#shorthand-ternary-operator",
      },
    ],
  },
  {
    name: "get_magic_quotes_gpc",
    description: "Gets the current configuration setting of magic_quotes_gpc",
    keywords: ["functions", "deprecated", "removed"],
    added: "0.0",
    deprecated: "7.4",
    removed: "8.0",
    resources: [
      {
        name: "get_magic_quotes_gpc (php.net)",
        url: "https://www.php.net/manual/en/function.get-magic-quotes-gpc.php",
      },
    ],
  },
  {
    name: "FILTER_FLAG_SCHEME_REQUIRED constant",
    description:
      "Filter flag for `filter_var()` for use with `FILTER_VALIDATE_URL`",
    keywords: [
      "filters",
      "constants",
      "deprecated",
      "removed",
      "urls",
      "validation",
    ],
    added: "0.0",
    deprecated: "7.3.0",
    removed: "8.0",
    resources: [
      {
        name: "Validate filters (php.net)",
        url: "https://www.php.net/manual/en/filter.filters.validate.php",
      },
      {
        name: "Filter flags (php.net)",
        url: "https://www.php.net/manual/en/filter.filters.flags.php",
      },
    ],
  },
  {
    name: "FILTER_FLAG_HOST_REQUIRED constant",
    description:
      "Filter flag for `filter_var()` for use with `FILTER_VALIDATE_URL`",
    keywords: [
      "filters",
      "constants",
      "deprecated",
      "removed",
      "urls",
      "validation",
    ],
    added: "0.0",
    deprecated: "7.3.0",
    removed: "8.0",
    resources: [
      {
        name: "Validate filters (php.net)",
        url: "https://www.php.net/manual/en/filter.filters.validate.php",
      },
      {
        name: "Filter flags (php.net)",
        url: "https://www.php.net/manual/en/filter.filters.flags.php",
      },
    ],
  },
  {
    name: "Dynamic properties",
    description: "Set values on undeclared class properties",
    keywords: ["class", "dynamic", "deprecated"],
    added: "0.0",
    deprecated: "8.2",
    removed: "9.0",
    resources: [
      {
        name: "Announcement (php.net)",
        url: "https://www.php.net/releases/8.2/en.php#deprecate_dynamic_properties",
      },
      {
        name: "RFC (php.net)",
        url: "https://wiki.php.net/rfc/deprecate_dynamic_properties",
      },
      {
        name: "Dynamic Properties Deprecated (PHP.Watch)",
        url: "https://php.watch/versions/8.2/dynamic-properties-deprecated",
      },
    ],
  },
  {
    name: "Deprecate ${} string interpolation",
    description:
      '`"${foo}"` is deprecated in PHP 8.2; `"{$foo}"` is still allowed.',
    keywords: ["dynamic", "variables", "strings", "dollar", "brace"],
    added: "0.0",
    deprecated: "8.2",
    removed: "9.0",
    resources: [
      {
        name: "RFC (php.net)",
        url: "https://wiki.php.net/rfc/deprecate_dollar_brace_string_interpolation",
      },
      {
        name: "Deprecate ${} string interpolation (stitcher.io)",
        url: "https://stitcher.io/blog/new-in-php-82#deprecate-${}-string-interpolation-rfc",
      },
    ],
  },
  {
    name: "Deprecate partially supported callables",
    description:
      "deprecate callables that are supported by `call_user_func($callable)`, but not by `$callable()` - read the resources!",
    keywords: [],
    added: "0.0",
    deprecated: "8.2",
    removed: "9.0",
    resources: [
      {
        name: "RFC (php.net)",
        url: "https://wiki.php.net/rfc/deprecate_partially_supported_callables",
      },
      {
        name: "Deprecate partially supported callables (stitcher.io)",
        url: "https://stitcher.io/blog/new-in-php-82#deprecate-partially-supported-callables-rfc",
      },
    ],
  },
  {
    name: "utf8_encode (deprecated)",
    description:
      "utf8_encode and utf8_decode Functions Deprecated - The RFC suggests using mb_convert_encoding() instead.",
    keywords: ["encode", "encoding", "utf8", "deprecations"],
    added: "0.0",
    deprecated: "8.2",
    removed: "9.0",
    resources: [
      {
        name: "RFC (php.net)",
        url: "https://wiki.php.net/rfc/remove_utf8_decode_and_utf8_encode",
      },
      {
        name: "utf8_encode() and utf8_decode() deprecations (stitcher.io)",
        url: "https://stitcher.io/blog/new-in-php-82#utf8_encode()-and-utf8_decode()-deprecations-rfc",
      },
    ],
  },
  {
    name: "utf8_decode (deprecated)",
    description:
      "utf8_encode and utf8_decode Functions Deprecated - The RFC suggests using mb_convert_encoding() instead.",
    keywords: ["decode", "decoding", "utf8", "deprecations"],
    added: "0.0",
    deprecated: "8.2",
    removed: "9.0",
    resources: [
      {
        name: "RFC (php.net)",
        url: "https://wiki.php.net/rfc/remove_utf8_decode_and_utf8_encode",
      },
      {
        name: "utf8_encode() and utf8_decode() deprecations (stitcher.io)",
        url: "https://stitcher.io/blog/new-in-php-82#utf8_encode()-and-utf8_decode()-deprecations-rfc",
      },
    ],
  },
];

module.exports = features;
