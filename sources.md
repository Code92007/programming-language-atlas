# 编程语言关系知识图谱：范围、关系与依据

覆盖工业界通用语言、行业 DSL、方言、存量系统语言，并补充历史参照。精选主要关系，不是语言或连线的穷尽清单。

收录 114 个语言、方言及家族/历史节点，205 条精选关系。

## 如何读图

- 用途分区便于浏览，不代表互斥分类；许多语言跨领域。
- 特征相似是定性对照，不是相似度评分或历史继承结论。
- 同生态、编译输出不等于语法兼容；FFI 和混编通常存在工具链及特征限制。
- 历史源头区含语言家族、研究语言和历史语言；Smalltalk 等也仍有工业应用。

箭头只用于“派生/扩展”“设计借鉴”“编译输出”；从来源指向结果。特征相似和生态联系用无向线。

“官方文档／作者资料”表示所列来源支持关系；“特征对照／整理”是依据特征做的比较，不作为直接传承的证据。

## 节点

| 分区 | 语言 | 说明 |
| --- | --- | --- |
| 系统与原生 | C | 操作系统、驱动、嵌入式；许多语言通过 C ABI 接入原生库 |
| 系统与原生 | C++ | 系统、游戏、数据库、低延迟服务；类、模板与 RAII |
| 系统与原生 | Rust | 系统与基础设施；所有权、借用检查与模式匹配 |
| 系统与原生 | Go / Golang | 云服务、网络与基础设施；GC、goroutine 与 channel |
| 系统与原生 | Zig | 原生与嵌入式；显式内存管理、comptime 与 C 互通 |
| 系统与原生 | D | 原生应用；C 风格语法，支持 C 与部分 C++ 互操作 |
| 系统与原生 | Nim | 原生工具与嵌入式；缩进语法、静态类型与多种编译后端 |
| 系统与原生 | Ada | 航空、轨道交通等高可靠系统；强类型与契约 |
| 系统与原生 | Fortran | 数值计算、仿真与高性能计算 |
| 系统与原生 | Pascal | 结构化编程家族；工业软件中存在存量与现代实现 |
| 系统与原生 | Delphi / Object Pascal | 桌面、数据库及企业应用；Pascal 家族的对象扩展 |
| 系统与原生 | Objective-C | Apple 生态的存量应用；C 与消息发送式对象模型 |
| 系统与原生 | 汇编 / ASM | 指令集语言家族；启动、驱动、内核及性能关键路径 |
| 系统与原生 | Forth | 栈式语言；嵌入式、设备与交互式固件工具 |
| 企业与移动 | Java | 企业后端与 JVM 生态；与 C/C++ 有词法和语法联系 |
| 企业与移动 | Kotlin | Android、后端与多平台；Java 互操作与空安全 |
| 企业与移动 | C# | 企业服务、桌面与游戏；.NET 生态 |
| 企业与移动 | Swift | Apple 应用及服务端；值类型、协议与原生互操作 |
| 企业与移动 | 仓颉 / Cangjie | 应用开发；func、let/var、类、接口与模式匹配 |
| 企业与移动 | Scala | JVM 后端与数据平台；面向对象结合函数式 |
| 企业与移动 | Groovy | JVM 自动化、构建与业务脚本 |
| 企业与移动 | Dart | Flutter 应用；原生、JavaScript 与 WebAssembly 编译目标 |
| 企业与移动 | F# | ML 风格的 .NET 函数式语言 |
| 企业与移动 | Visual Basic .NET | BASIC 家族的 .NET 企业及桌面语言 |
| 企业与移动 | Apex | Salesforce 业务逻辑；Java 风格语法与平台数据访问 |
| Web 与游戏脚本 | JavaScript | 浏览器与服务端；与 Java 并非父子语言 |
| Web 与游戏脚本 | TypeScript | JavaScript 的静态类型扩展；通常擦除类型后输出 JS |
| Web 与游戏脚本 | PHP | Web 后端；语法借鉴 C、Java 与 Perl |
| Web 与游戏脚本 | Ruby | Web、自动化与业务应用；对象模型与代码块 |
| Web 与游戏脚本 | Perl | 文本处理、运维与企业存量脚本 |
| Web 与游戏脚本 | Raku | 源于 Perl 6 项目，已成为独立语言 |
| Web 与游戏脚本 | Lua | 游戏与应用内嵌脚本；小型运行时和 C API |
| Web 与游戏脚本 | Luau | 基于 Lua 5.1 演进，增加渐进类型等机制 |
| Web 与游戏脚本 | Crystal | Ruby 风格语法，静态类型并编译为原生程序 |
| Web 与游戏脚本 | Haxe | 游戏与跨平台开发；支持多个源语言编译目标 |
| Web 与游戏脚本 | ActionScript | ECMAScript 家族；AIR 等存量应用 |
| Web 与游戏脚本 | CoffeeScript | 面向 JavaScript 的简洁语法层；仍见于存量项目 |
| Web 与游戏脚本 | Elm | 函数式前端语言；编译为 JavaScript |
| Web 与游戏脚本 | PureScript | Haskell 风格的类型化函数式语言；常编译为 JS |
| Web 与游戏脚本 | ReScript | 源于 OCaml/ML 编译器传统；面向 JS 生态 |
| Web 与游戏脚本 | Reason | OCaml 的另一种语法及工具链 |
| Web 与游戏脚本 | Hack | 从 PHP 体系发展；HHVM 与渐进类型 |
| Web 与游戏脚本 | GDScript | Godot 脚本；缩进语法像 Python，但不是其派生语言 |
| Web 与游戏脚本 | Squirrel | 游戏嵌入式脚本；C/C++ 风格语法 |
| 数据与科学计算 | Python | 自动化、数据、AI 与后端；缩进、动态类型与庞大库生态 |
| 数据与科学计算 | Julia | 科学计算与数值应用；多重派发与即时编译 |
| 数据与科学计算 | R | 统计分析与可视化；与 S 有直接历史联系 |
| 数据与科学计算 | MATLAB | 工程、控制与数值计算；矩阵表达与工具箱 |
| 数据与科学计算 | GNU Octave | 数值计算；大量语法以 MATLAB 兼容为目标 |
| 数据与科学计算 | SAS | 企业统计、医药及数据处理 |
| 数据与科学计算 | Stata | 计量、社会科学及统计分析 |
| 数据与科学计算 | Mojo | Python 风格语法与系统级能力；AI 计算生态 |
| 数据与科学计算 | Cython | Python 的扩展语言；静态类型与 C/C++ 调用 |
| 数据与科学计算 | Wolfram Language | 符号计算、算法与科学计算 |
| 数据与科学计算 | q / kdb+ | 金融时序数据与分析；q-sql 查询表达 |
| 函数式与并发 | Common Lisp | Lisp 方言；符号处理、宏与工程系统 |
| 函数式与并发 | Scheme | Lisp 方言；词法作用域与精简核心 |
| 函数式与并发 | Racket | Scheme/Lisp 传统；语言构建与领域专用语言 |
| 函数式与并发 | Clojure | JVM 上的 Lisp；不可变数据与 Java 互通 |
| 函数式与并发 | Standard ML | ML 家族；代数数据类型、模块与模式匹配 |
| 函数式与并发 | OCaml | ML 家族；类型推断、模块、对象与函数式 |
| 函数式与并发 | Haskell | 纯函数式、惰性求值与类型类 |
| 函数式与并发 | Erlang | 电信与分布式服务；BEAM、消息传递与容错 |
| 函数式与并发 | Elixir | BEAM 生态；宏、管道与分布式应用 |
| 函数式与并发 | Gleam | 静态类型函数式语言；BEAM 或 JS 目标 |
| 函数式与并发 | Prolog | 逻辑编程；规则、推理、约束与语言处理 |
| 查询与数据建模 | SQL | 关系数据查询语言家族；此节点表示共同基础，而非某一厂商版本 |
| 查询与数据建模 | PL/SQL | Oracle 的 SQL 过程式扩展 |
| 查询与数据建模 | T-SQL | SQL Server / Azure SQL 的 SQL 方言 |
| 查询与数据建模 | PL/pgSQL | PostgreSQL 的 SQL 过程语言 |
| 查询与数据建模 | DAX | Power BI / Analysis Services 的分析表达式语言 |
| 查询与数据建模 | Power Query M | Power Query 数据转换；函数式表达式语言 |
| 查询与数据建模 | KQL / Kusto | 日志、遥测与分析查询；管道表达式 |
| 查询与数据建模 | Cypher | 属性图查询；声明式模式匹配 |
| 查询与数据建模 | GraphQL | API 查询与类型系统；不是 SQL 方言 |
| 查询与数据建模 | SOQL | Salesforce 对象查询语言；SQL 风格的受限查询 |
| 自动化与构建 | Bourne shell / sh | Unix shell 语言传统；此节点也代表兼容脚本基础 |
| 自动化与构建 | Bash | Bourne shell 的兼容扩展 |
| 自动化与构建 | Zsh | Unix shell；交互式使用与脚本 |
| 自动化与构建 | PowerShell | 以 .NET 对象为管道数据的跨平台自动化 |
| 自动化与构建 | AWK | 模式—动作式文本与记录处理 |
| 自动化与构建 | Tcl | 嵌入式命令语言；EDA、测试与自动化 |
| 自动化与构建 | VBA | Office 等宿主的 BASIC 家族宏语言 |
| 自动化与构建 | Starlark | Python 风格的受限配置语言；Bazel 等构建系统 |
| 自动化与构建 | AutoLISP | AutoCAD 的 Lisp 方言与自动化语言 |
| 行业、硬件与合约 | COBOL | 金融、政企及大型机的业务系统 |
| 行业、硬件与合约 | RPG | IBM i 的业务应用与存量系统 |
| 行业、硬件与合约 | ABAP | SAP 业务系统；内建 ABAP SQL |
| 行业、硬件与合约 | PL/I | 大型机业务与系统应用；支持 SQL 等集成 |
| 行业、硬件与合约 | CUDA C++ | GPU 编程；C++ 的 CUDA 扩展 |
| 行业、硬件与合约 | OpenCL C | 异构设备内核语言；以 C99 为基础扩展 |
| 行业、硬件与合约 | Verilog | 数字硬件设计与仿真 |
| 行业、硬件与合约 | SystemVerilog | 扩展 Verilog，涵盖硬件设计与验证 |
| 行业、硬件与合约 | VHDL | 数字硬件描述、仿真与综合 |
| 行业、硬件与合约 | Structured Text / ST | IEC 61131-3 的文本式 PLC 编程语言 |
| 行业、硬件与合约 | Ladder Diagram / LD | IEC 61131-3 的图形化梯形图语言 |
| 行业、硬件与合约 | Function Block Diagram | IEC 61131-3 的图形化功能块语言 |
| 行业、硬件与合约 | LabVIEW G | 图形化数据流语言；测试、测量与自动化 |
| 行业、硬件与合约 | Solidity | EVM 智能合约；受 C++、Python、JS 影响 |
| 行业、硬件与合约 | Vyper | EVM 智能合约；Python 风格语法 |
| 行业、硬件与合约 | Move | 面向链上资源的合约语言；独立类型与资源规则 |
| 历史源头与设计参照 | BCPL | 历史节点：B 和 C 的早期语言背景 |
| 历史源头与设计参照 | B | 历史节点：C 的直接前身 |
| 历史源头与设计参照 | ALGOL 家族 | 历史节点：多种结构化语言的共同背景 |
| 历史源头与设计参照 | Simula | 历史节点：类与面向对象的重要来源 |
| 历史源头与设计参照 | Smalltalk | 设计参照；也仍存在商业实现及存量应用 |
| 历史源头与设计参照 | ABC | 历史节点：Python 缩进和高层数据类型的灵感来源 |
| 历史源头与设计参照 | Modula 家族 | 历史/设计参照；包含 Modula-2 与 Modula-3，不合并其机制 |
| 历史源头与设计参照 | Cyclone | 历史研究节点：安全 C 与区域内存管理 |
| 历史源头与设计参照 | S | 历史节点：R 的直接设计参照 |
| 历史源头与设计参照 | BASIC 家族 | 历史/存量语言家族：VB.NET 和 VBA 的背景 |
| 历史源头与设计参照 | Lisp 家族 | 历史与家族节点；Common Lisp、Scheme 等并非同一语言 |
| 历史源头与设计参照 | ML 家族 | 历史与家族节点；SML、OCaml、F# 等的共同传统 |
| 历史源头与设计参照 | Self | 历史研究节点：JavaScript 原型模型的来源之一 |

## 逐条关系

| 来源 | 目标 | 类型 | 关系与适用范围 | 依据性质 | 资料 |
| --- | --- | --- | --- | --- | --- |
| BCPL | B | 派生 / 扩展 | 历史前身：B 从 BCPL 的传统发展而来。 | 官方文档／作者资料 | [Dennis Ritchie / The Development of the C Language](https://www.nokia.com/bell-labs/about/dennis-m-ritchie/chist.html) |
| B | C | 派生 / 扩展 | 直接前身：C 在 B 的基础上发展，加入类型等机制。 | 官方文档／作者资料 | [Dennis Ritchie / The Development of the C Language](https://www.nokia.com/bell-labs/about/dennis-m-ritchie/chist.html) |
| C | C++ | 派生 / 扩展 | 对象与泛型扩展：C++ 从 C with Classes 发展而来；现代 C 与 C++ 不是完全兼容的集合关系。 | 官方文档／作者资料 | [Bjarne Stroustrup / C++ FAQ](https://www.stroustrup.com/bs_faq.html) |
| Simula | C++ | 设计借鉴 | 类与对象：C++ 的类设计受到 Simula 的影响。 | 官方文档／作者资料 | [Bjarne Stroustrup / C++ FAQ](https://www.stroustrup.com/bs_faq.html) |
| ALGOL 家族 | Pascal | 设计借鉴 | 结构化传统：Pascal 与 ALGOL 传统的结构化语法、类型及块结构有历史联系。 | 特征对照／整理 | [Free Pascal / Introduction](https://www.freepascal.org/docs-html/ref/ref.html) |
| Pascal | Delphi / Object Pascal | 派生 / 扩展 | Object Pascal：Delphi 语言属于 Object Pascal 传统。 | 官方文档／作者资料 | [Embarcadero / Delphi Language Guide](https://docwiki.embarcadero.com/RADStudio/en/Delphi_Language_Guide_Index) |
| Pascal | Modula 家族 | 设计借鉴 | 模块化传统：这里比较 Pascal 与 Modula 家族的结构化/模块化传统，不把 Modula-2 和 Modula-3 当作同一种语言。 | 特征对照／整理 | [Go FAQ / Origins](https://go.dev/doc/faq#ancestors)、[Nim / Official overview](https://nim-lang.org/) |
| C | Objective-C | 派生 / 扩展 | C 加对象机制：Objective-C 在 C 的基础上引入对象与消息发送。 | 官方文档／作者资料 | [Apple / The Objective-C Programming Language](https://developer.apple.com/library/archive/documentation/Cocoa/Conceptual/ObjectiveC/Introduction/introObjectiveC.html) |
| Smalltalk | Objective-C | 设计借鉴 | 消息式对象模型：Objective-C 的对象消息模型具有 Smalltalk 传统。 | 官方文档／作者资料 | [Apple / The Objective-C Programming Language](https://developer.apple.com/library/archive/documentation/Cocoa/Conceptual/ObjectiveC/Introduction/introObjectiveC.html) |
| C | Java | 设计借鉴 | 词法与语法：JLS 明确说明 Java 的词法结构以 C 和 C++ 为基础。 | 官方文档／作者资料 | [Java Language Specification / Introduction](https://docs.oracle.com/javase/specs/jls/se25/html/jls-1.html) |
| C++ | Java | 设计借鉴 | 词法与语法：Java 取用部分 C++ 风格语法，但类型和运行时组织不同。 | 官方文档／作者资料 | [Java Language Specification / Introduction](https://docs.oracle.com/javase/specs/jls/se25/html/jls-1.html) |
| Java | C# | 特征相似 | 类与接口写法：大括号、类和接口等写法相似；本边不是直接派生结论。 | 特征对照／整理 | [Microsoft / Tips for Java developers learning C#](https://learn.microsoft.com/en-us/dotnet/csharp/tour-of-csharp/tips-for-java-developers) |
| Java | Kotlin | 设计借鉴 | 务实语言设计：Kotlin 官方列出的灵感之一。 | 官方文档／作者资料 | [Kotlin FAQ](https://kotlinlang.org/docs/faq.html) |
| C# | Kotlin | 设计借鉴 | 语言设计借鉴：Kotlin 官方列出的灵感之一。 | 官方文档／作者资料 | [Kotlin FAQ](https://kotlinlang.org/docs/faq.html) |
| Scala | Kotlin | 设计借鉴 | 语言设计借鉴：Kotlin 官方列出的灵感之一。 | 官方文档／作者资料 | [Kotlin FAQ](https://kotlinlang.org/docs/faq.html) |
| Groovy | Kotlin | 设计借鉴 | 语言设计借鉴：Kotlin 官方列出的灵感之一。 | 官方文档／作者资料 | [Kotlin FAQ](https://kotlinlang.org/docs/faq.html) |
| JavaScript | Kotlin | 设计借鉴 | 语言设计借鉴：Kotlin FAQ 列出的设计灵感之一。 | 官方文档／作者资料 | [Kotlin FAQ](https://kotlinlang.org/docs/faq.html) |
| Java | Kotlin | 互通 / 同生态 | Java 互操作：Java 与 Kotlin/JVM 可互相调用；不是所有 Kotlin 平台都使用 JVM。 | 官方文档／作者资料 | [Kotlin FAQ](https://kotlinlang.org/docs/faq.html) |
| Java | Scala | 互通 / 同生态 | JVM / Java 库：Scala/JVM 与 Java 生态互通。 | 官方文档／作者资料 | [Scala / Official overview](https://www.scala-lang.org/) |
| Java | Groovy | 互通 / 同生态 | JVM / Java 库：Groovy 可使用 Java 类库并与 Java 代码协作。 | 官方文档／作者资料 | [Groovy / Differences from Java](https://groovy-lang.org/differences.html) |
| Java | Clojure | 互通 / 同生态 | JVM 互通：Clojure 设计目标包括与 JVM 和 Java 生态共生。 | 官方文档／作者资料 | [Clojure / Rationale](https://clojure.org/about/rationale) |
| Scala | OCaml | 特征相似 | ADT 与模式匹配：两者都有代数数据类型、模式匹配和类型推断；并非相同类型系统。 | 特征对照／整理 | [OCaml / History](https://ocaml.org/about)、[Scala / Official overview](https://www.scala-lang.org/) |
| Scala | Haskell | 特征相似 | 函数式与类型抽象：函数式表达和类型抽象有相似之处；Scala 并非纯函数式语言。 | 特征对照／整理 | [Scala / Official overview](https://www.scala-lang.org/)、[Haskell / Official overview](https://www.haskell.org/) |
| C# | F# | 互通 / 同生态 | .NET 互通：F# 与 C# 同属 .NET 生态，可通过符合平台约束的 API 互通。 | 官方文档／作者资料 | [Microsoft / Language independence and interoperability](https://learn.microsoft.com/en-us/dotnet/standard/language-independence)、[Microsoft / F# Tools and Resources](https://learn.microsoft.com/en-us/archive/msdn-magazine/2011/april/msdn-magazine-toolbox-fsharp-tools-and-resources) |
| C# | Visual Basic .NET | 互通 / 同生态 | .NET 互通：C# 与 VB.NET 基于 CLR 与公共类型系统协作。 | 官方文档／作者资料 | [Microsoft / Language independence and interoperability](https://learn.microsoft.com/en-us/dotnet/standard/language-independence)、[Microsoft / Visual Basic language strategy](https://learn.microsoft.com/en-us/dotnet/visual-basic/getting-started/strategy) |
| C# | PowerShell | 互通 / 同生态 | .NET 对象：PowerShell 可使用 .NET 类型与对象；并非 C# 的派生语言。 | 官方文档／作者资料 | [Microsoft / PowerShell overview](https://learn.microsoft.com/en-us/powershell/scripting/overview) |
| BASIC 家族 | Visual Basic .NET | 派生 / 扩展 | BASIC 家族：VB.NET 属于 Visual Basic / BASIC 传统，运行于 .NET。 | 官方文档／作者资料 | [Microsoft / Visual Basic language strategy](https://learn.microsoft.com/en-us/dotnet/visual-basic/getting-started/strategy) |
| BASIC 家族 | VBA | 派生 / 扩展 | BASIC 家族：VBA 属于 Visual Basic / BASIC 传统，用于宿主自动化。 | 官方文档／作者资料 | [Microsoft / VBA overview](https://learn.microsoft.com/en-us/office/vba/library-reference/concepts/getting-started-with-vba-in-office) |
| Visual Basic .NET | VBA | 特征相似 | 语法亲缘：同属 Visual Basic 传统，但运行时、宿主 API 与语言能力不同。 | 特征对照／整理 | [Microsoft / Visual Basic language strategy](https://learn.microsoft.com/en-us/dotnet/visual-basic/getting-started/strategy)、[Microsoft / VBA overview](https://learn.microsoft.com/en-us/office/vba/library-reference/concepts/getting-started-with-vba-in-office) |
| Java | Apex | 设计借鉴 | Java 风格语法：Salesforce 官方说明 Apex 以 Java 语法为基础。 | 官方文档／作者资料 | [Salesforce / Introduction to Apex for Java Developers](https://developer.salesforce.com/blogs/2022/09/an-introduction-to-apex-for-java-developers) |
| Java | Dart | 特征相似 | 类与泛型写法：静态类型、类、泛型及大括号写法有相似之处，不是 Java 方言。 | 特征对照／整理 | [Java Language Specification / Introduction](https://docs.oracle.com/javase/specs/jls/se25/html/jls-1.html)、[Dart / Overview](https://dart.dev/overview) |
| C# | Dart | 特征相似 | 现代 OO 写法：类、泛型、异步等常见写法可类比，语义及运行时不同。 | 特征对照／整理 | [Microsoft / Tips for Java developers learning C#](https://learn.microsoft.com/en-us/dotnet/csharp/tour-of-csharp/tips-for-java-developers)、[Dart / Overview](https://dart.dev/overview) |
| Kotlin | Swift | 特征相似 | 可空类型与简洁语法：不可变/可变声明、类型后置、可空类型等表面语法相似。 | 特征对照／整理 | [Kotlin Basic Syntax](https://kotlinlang.org/docs/basic-syntax.html)、[Swift / A Swift Tour](https://docs.swift.org/swift-book/GuidedTour/GuidedTour.html) |
| Kotlin | 仓颉 / Cangjie | 特征相似 | 现代静态语法：类、接口、类型后置等写法相似；不能据此断言继承关系。 | 特征对照／整理 | [Kotlin Basic Syntax](https://kotlinlang.org/docs/basic-syntax.html)、[仓颉 / 开发指南](https://docs.cangjie-lang.cn/cjnative/user_manual/source_zh_cn/basic_programming_concepts/function.html) |
| Swift | 仓颉 / Cangjie | 特征相似 | func 与 let/var：二者使用 func 与 let/var 等相似关键词，细节和语义仍不同。 | 特征对照／整理 | [Swift / A Swift Tour](https://docs.swift.org/swift-book/GuidedTour/GuidedTour.html)、[仓颉 / 开发指南](https://docs.cangjie-lang.cn/cjnative/user_manual/source_zh_cn/basic_programming_concepts/function.html) |
| Swift | Rust | 特征相似 | 枚举与模式匹配：两者都能用关联数据的枚举和模式匹配建模，但内存及类型语义不同。 | 特征对照／整理 | [Swift / A Swift Tour](https://docs.swift.org/swift-book/GuidedTour/GuidedTour.html)、[Rust Reference / Influences](https://doc.rust-lang.org/reference/influences.html) |
| Objective-C | Swift | 互通 / 同生态 | Apple 混编：Swift 可以与 Objective-C API 互通，主要用于 Apple 生态。 | 官方文档／作者资料 | [Swift / C++ and Objective-C interoperability](https://www.swift.org/documentation/cxx-interop/) |
| C | Swift | 互通 / 同生态 | C API 互通：Swift 默认支持导入 C API。 | 官方文档／作者资料 | [Swift / C++ and Objective-C interoperability](https://www.swift.org/documentation/cxx-interop/) |
| C++ | Swift | 互通 / 同生态 | 受限双向互通：Swift 支持 C++ 互操作，受可导入/可导出的语言特征限制。 | 官方文档／作者资料 | [Swift / C++ and Objective-C interoperability](https://www.swift.org/documentation/cxx-interop/) |
| C | 仓颉 / Cangjie | 互通 / 同生态 | C ABI / FFI：仓颉提供 C 语言互操作机制；本边只表达 FFI 联系。 | 官方文档／作者资料 | [仓颉 / C 互操作](https://docs.cangjie-lang.cn/docs/1.1.0/dev-guide/source_zh_cn/FFI/cangjie-c.html) |
| C++ | Rust | 设计借鉴 | RAII / 移动语义：Rust Reference 列出 C++ 的 RAII、引用、移动语义等影响。 | 官方文档／作者资料 | [Rust Reference / Influences](https://doc.rust-lang.org/reference/influences.html) |
| OCaml | Rust | 设计借鉴 | ADT / 模式匹配：Rust 借鉴 ML/OCaml 的代数数据类型、模式匹配和推断思路。 | 官方文档／作者资料 | [Rust Reference / Influences](https://doc.rust-lang.org/reference/influences.html) |
| Standard ML | Rust | 设计借鉴 | 类型与匹配：Rust Reference 将 SML 与 OCaml 并列为相关灵感来源。 | 官方文档／作者资料 | [Rust Reference / Influences](https://doc.rust-lang.org/reference/influences.html) |
| Haskell | Rust | 设计借鉴 | 类型类思路：Rust 设计受到 Haskell 类型类等启发；traits 并不等同于类型类。 | 官方文档／作者资料 | [Rust Reference / Influences](https://doc.rust-lang.org/reference/influences.html) |
| Cyclone | Rust | 设计借鉴 | 区域内存思路：历史上的区域内存管理研究是灵感之一，不表示机制完全相同。 | 官方文档／作者资料 | [Rust Reference / Influences](https://doc.rust-lang.org/reference/influences.html) |
| Erlang | Rust | 设计借鉴 | 消息与容错思路：Rust Reference 列出 Erlang 的消息传递等历史影响；部分早期设计已移除。 | 官方文档／作者资料 | [Rust Reference / Influences](https://doc.rust-lang.org/reference/influences.html) |
| Scheme | Rust | 设计借鉴 | 卫生宏：Rust Reference 列出的卫生宏设计来源。 | 官方文档／作者资料 | [Rust Reference / Influences](https://doc.rust-lang.org/reference/influences.html) |
| Ruby | Rust | 设计借鉴 | 闭包语法：Rust Reference 列出 Ruby 的闭包语法等历史影响。 | 官方文档／作者资料 | [Rust Reference / Influences](https://doc.rust-lang.org/reference/influences.html) |
| C# | Rust | 设计借鉴 | 属性标注：Rust Reference 列出 C# attributes 的影响。 | 官方文档／作者资料 | [Rust Reference / Influences](https://doc.rust-lang.org/reference/influences.html) |
| Swift | Rust | 设计借鉴 | 可选值绑定：Rust Reference 列出 optional bindings 的设计影响。 | 官方文档／作者资料 | [Rust Reference / Influences](https://doc.rust-lang.org/reference/influences.html) |
| C | Rust | 互通 / 同生态 | C ABI / FFI：Rust 可通过 extern C 等边界与 C 库连接；FFI 需处理不安全边界。 | 官方文档／作者资料 | [Rust Reference / External blocks](https://doc.rust-lang.org/reference/items/external-blocks.html) |
| C | Go / Golang | 设计借鉴 | 基础语法：Go FAQ 将 Go 的基础语法放在 C 家族中。 | 官方文档／作者资料 | [Go FAQ / Origins](https://go.dev/doc/faq#ancestors) |
| Pascal | Go / Golang | 设计借鉴 | 声明与包：Go FAQ 提及 Pascal/Modula/Oberon 家族对声明及包组织的影响。 | 官方文档／作者资料 | [Go FAQ / Origins](https://go.dev/doc/faq#ancestors) |
| Modula 家族 | Go / Golang | 设计借鉴 | 声明与包：此处对应 Modula/Oberon 传统，不表示 Go 是其直接派生。 | 官方文档／作者资料 | [Go FAQ / Origins](https://go.dev/doc/faq#ancestors) |
| C | Go / Golang | 互通 / 同生态 | cgo：Go 可经 cgo 调用 C；不代表可直接导入任意 C++ API。 | 官方文档／作者资料 | [Go FAQ / Origins](https://go.dev/doc/faq#ancestors) |
| C | Zig | 互通 / 同生态 | C 头文件与 ABI：Zig 支持与 C 头文件、库及 ABI 协作。 | 官方文档／作者资料 | [Zig / Language Reference](https://ziglang.org/documentation/master/) |
| C | D | 互通 / 同生态 | C 兼容接口：D 可调用 C 接口。 | 官方文档／作者资料 | [D / Interfacing to C++](https://dlang.org/spec/cpp_interface.html) |
| C++ | D | 互通 / 同生态 | 部分 C++ 互通：D 提供 C++ 互操作，存在语言特征及 ABI 限制。 | 官方文档／作者资料 | [D / Interfacing to C++](https://dlang.org/spec/cpp_interface.html) |
| C++ | D | 特征相似 | 原生与 C 风格：语法及原生编程诉求有相似之处，不是 C++ 的超集。 | 特征对照／整理 | [D / Interfacing to C++](https://dlang.org/spec/cpp_interface.html)、[Bjarne Stroustrup / C++ FAQ](https://www.stroustrup.com/bs_faq.html) |
| Python | Nim | 设计借鉴 | 语法与表达力：Nim 官方将 Python 列为设计概念来源之一。 | 官方文档／作者资料 | [Nim / Official overview](https://nim-lang.org/) |
| Ada | Nim | 设计借鉴 | 语言设计概念：Nim 官方列出 Ada 的设计影响。 | 官方文档／作者资料 | [Nim / Official overview](https://nim-lang.org/) |
| Modula 家族 | Nim | 设计借鉴 | 语言设计概念：Nim 官方列出 Modula 的设计影响。 | 官方文档／作者资料 | [Nim / Official overview](https://nim-lang.org/) |
| C++ | Nim | 设计借鉴 | 确定性资源管理：Nim 官方提及析构与移动语义受到 C++、Rust 的启发。 | 官方文档／作者资料 | [Nim / Official overview](https://nim-lang.org/) |
| Rust | Nim | 设计借鉴 | 析构与移动思路：Nim 官方提及 Rust 对其资源管理设计的影响。 | 官方文档／作者资料 | [Nim / Official overview](https://nim-lang.org/) |
| Nim | C | 编译输出 | 编译后端：Nim 支持输出 C 代码；编译目标不等于祖先语言。 | 官方文档／作者资料 | [Nim / Official overview](https://nim-lang.org/) |
| Nim | C++ | 编译输出 | 编译后端：Nim 支持输出 CPP 代码；编译目标不等于祖先语言。 | 官方文档／作者资料 | [Nim / Official overview](https://nim-lang.org/) |
| Nim | JavaScript | 编译输出 | 编译后端：Nim 支持输出 JS 代码；编译目标不等于祖先语言。 | 官方文档／作者资料 | [Nim / Official overview](https://nim-lang.org/) |
| 汇编 / ASM | C | 互通 / 同生态 | 内联汇编 / 链接：以 GCC 扩展内联汇编等方式协作；ASM 在这里是指令集语言家族。 | 官方文档／作者资料 | [GCC / Extended Asm](https://gcc.gnu.org/onlinedocs/gcc/Extended-Asm.html) |
| Forth | C | 互通 / 同生态 | C 接口：Gforth 实现支持调用 C 库；不表示所有 Forth 实现共享同一 FFI。 | 官方文档／作者资料 | [Gforth / C Interface](https://gforth.org/manual/C-Interface.html) |
| ABC | Python | 设计借鉴 | 缩进与高层类型：Python 作者明确提到 ABC 的缩进及高层数据类型影响。 | 官方文档／作者资料 | [Python / General FAQ](https://docs.python.org/3/faq/general.html) |
| Modula 家族 | Python | 设计借鉴 | 异常机制：Python 作者明确提到 Modula-3 对异常语法与语义等的影响。 | 官方文档／作者资料 | [Python / General FAQ](https://docs.python.org/3/faq/general.html) |
| Python | C | 互通 / 同生态 | 扩展与嵌入：CPython 提供 C API；C/C++ 可扩展或嵌入 Python。 | 官方文档／作者资料 | [Python / Extending and Embedding](https://docs.python.org/3/extending/index.html) |
| Python | C++ | 互通 / 同生态 | 原生扩展：C++ 可通过 CPython 接口及绑定层提供 Python 扩展。 | 官方文档／作者资料 | [Python / Extending and Embedding](https://docs.python.org/3/extending/index.html)、[Cython / About](https://cython.org/) |
| Python | Cython | 派生 / 扩展 | Python 语言扩展：Cython 扩展 Python，增加静态类型与原生调用能力。 | 官方文档／作者资料 | [Cython / About](https://cython.org/) |
| Cython | C | 编译输出 | 生成 C 扩展：Cython 可输出 C 代码，再由原生编译器构建扩展。 | 官方文档／作者资料 | [Cython / About](https://cython.org/) |
| Cython | C++ | 编译输出 | 生成 C++ 扩展：Cython 也可生成 C++ 并包装 C++ 库。 | 官方文档／作者资料 | [Cython / About](https://cython.org/) |
| Python | Mojo | 特征相似 | Python 风格语法：Mojo 官方介绍其熟悉的 Python 风格，同时强调系统能力；不等同于 Python 运行时。 | 官方文档／作者资料 | [Modular / Mojo language basics](https://docs.modular.com/mojo/manual/basics/) |
| Python | Mojo | 互通 / 同生态 | Python 互操作：Mojo 提供 Python 互操作。 | 官方文档／作者资料 | [Modular / Mojo language basics](https://docs.modular.com/mojo/manual/basics/) |
| Rust | Mojo | 特征相似 | 所有权与资源思路：Mojo 官方提及与 Rust 的共同之处；这里只做特征对照。 | 特征对照／整理 | [Modular / Mojo language basics](https://docs.modular.com/mojo/manual/basics/) |
| C++ | Mojo | 特征相似 | 系统级能力：Mojo 官方提及与 C++ 的共同之处；并不说明继承 C++。 | 特征对照／整理 | [Modular / Mojo language basics](https://docs.modular.com/mojo/manual/basics/) |
| Python | GDScript | 特征相似 | 缩进语法：Godot 官方明确：语法像 Python，但 GDScript 独立且不是基于 Python。 | 官方文档／作者资料 | [Godot / GDScript reference](https://docs.godotengine.org/en/stable/tutorials/scripting/gdscript/gdscript_basics.html) |
| Python | Starlark | 派生 / 扩展 | 受限 Python 方言：Starlark 是面向配置和扩展的 Python 方言；不是完整 Python。 | 官方文档／作者资料 | [Bazel / Starlark language](https://github.com/bazelbuild/starlark) |
| Python | CoffeeScript | 特征相似 | 缩进与简洁写法：对照缩进及表达式写法；CoffeeScript 的执行语义依托 JavaScript。 | 特征对照／整理 | [CoffeeScript / Official overview](https://coffeescript.org/)、[Python / General FAQ](https://docs.python.org/3/faq/general.html) |
| Python | Ruby | 特征相似 | 动态脚本与对象：两者都是动态、通用、面向对象语言，语法和对象机制并不相同。 | 特征对照／整理 | [Python / General FAQ](https://docs.python.org/3/faq/general.html)、[Ruby / About](https://www.ruby-lang.org/en/about/) |
| C | Julia | 设计借鉴 | C 的性能目标：Julia 创始宣言将此语言的长处列为设计诉求；不是直接派生或兼容承诺。 | 官方文档／作者资料 | [Julia / Why We Created Julia](https://julialang.org/blog/2012/02/why-we-created-julia/) |
| Ruby | Julia | 设计借鉴 | Ruby 的动态表达：Julia 创始宣言将此语言的长处列为设计诉求；不是直接派生或兼容承诺。 | 官方文档／作者资料 | [Julia / Why We Created Julia](https://julialang.org/blog/2012/02/why-we-created-julia/) |
| Lisp 家族 | Julia | 设计借鉴 | Lisp 的宏传统：Julia 创始宣言将此语言的长处列为设计诉求；不是直接派生或兼容承诺。 | 官方文档／作者资料 | [Julia / Why We Created Julia](https://julialang.org/blog/2012/02/why-we-created-julia/) |
| MATLAB | Julia | 设计借鉴 | MATLAB 的数学表达：Julia 创始宣言将此语言的长处列为设计诉求；不是直接派生或兼容承诺。 | 官方文档／作者资料 | [Julia / Why We Created Julia](https://julialang.org/blog/2012/02/why-we-created-julia/) |
| Python | Julia | 设计借鉴 | Python 的通用性：Julia 创始宣言将此语言的长处列为设计诉求；不是直接派生或兼容承诺。 | 官方文档／作者资料 | [Julia / Why We Created Julia](https://julialang.org/blog/2012/02/why-we-created-julia/) |
| R | Julia | 设计借鉴 | R 的统计体验：Julia 创始宣言将此语言的长处列为设计诉求；不是直接派生或兼容承诺。 | 官方文档／作者资料 | [Julia / Why We Created Julia](https://julialang.org/blog/2012/02/why-we-created-julia/) |
| Perl | Julia | 设计借鉴 | Perl 的文本处理：Julia 创始宣言将此语言的长处列为设计诉求；不是直接派生或兼容承诺。 | 官方文档／作者资料 | [Julia / Why We Created Julia](https://julialang.org/blog/2012/02/why-we-created-julia/) |
| Julia | C | 互通 / 同生态 | ccall / 原生库：Julia 可调用 C ABI 的原生函数。 | 官方文档／作者资料 | [Julia / Calling C and Fortran Code](https://docs.julialang.org/en/v1/manual/calling-c-and-fortran-code/) |
| Julia | Fortran | 互通 / 同生态 | 数值库互通：Julia 可经 C ABI 等方式接入 Fortran 数值库；需适配调用约定。 | 官方文档／作者资料 | [Julia / Calling C and Fortran Code](https://docs.julialang.org/en/v1/manual/calling-c-and-fortran-code/) |
| S | R | 派生 / 扩展 | S 的另一种实现：R 官方将 R 描述为 S 的另一种实现，存在重要差异。 | 官方文档／作者资料 | [R / What is R?](https://www.r-project.org/about.html) |
| Scheme | R | 设计借鉴 | 词法作用域：R FAQ 讨论 R 受到 Scheme 等语言的词法作用域启发。 | 官方文档／作者资料 | [R FAQ / Differences between R and S](https://cran.r-project.org/doc/FAQ/R-FAQ.html) |
| R | C | 互通 / 同生态 | 原生数值扩展：R 官方说明可链接并调用 C、C++ 和 Fortran 代码。 | 官方文档／作者资料 | [R / What is R?](https://www.r-project.org/about.html) |
| R | C++ | 互通 / 同生态 | 原生数值扩展：R 官方说明可链接并调用 C、C++ 和 Fortran 代码。 | 官方文档／作者资料 | [R / What is R?](https://www.r-project.org/about.html) |
| R | Fortran | 互通 / 同生态 | 原生数值扩展：R 官方说明可链接并调用 C、C++ 和 Fortran 代码。 | 官方文档／作者资料 | [R / What is R?](https://www.r-project.org/about.html) |
| MATLAB | GNU Octave | 特征相似 | 大量语法兼容：Octave 以大量兼容 MATLAB 语法为目标；不是完全等价实现。 | 官方文档／作者资料 | [GNU Octave / About](https://octave.org/about) |
| MATLAB | C | 互通 / 同生态 | MEX / 原生函数：MATLAB 可以通过 MEX 等机制调用原生代码。 | 官方文档／作者资料 | [MathWorks / Calling C and Fortran from MATLAB](https://www.mathworks.com/help/matlab/calling-c-and-fortran-programs.html) |
| MATLAB | C++ | 互通 / 同生态 | MEX / 原生函数：MATLAB 可以通过 MEX 等机制调用原生代码。 | 官方文档／作者资料 | [MathWorks / Calling C and Fortran from MATLAB](https://www.mathworks.com/help/matlab/calling-c-and-fortran-programs.html) |
| MATLAB | Fortran | 互通 / 同生态 | MEX / 原生函数：MATLAB 可以通过 MEX 等机制调用原生代码。 | 官方文档／作者资料 | [MathWorks / Calling C and Fortran from MATLAB](https://www.mathworks.com/help/matlab/calling-c-and-fortran-programs.html) |
| MATLAB | Python | 互通 / 同生态 | 双向集成：MathWorks 提供 Python 与 MATLAB 的调用集成方案。 | 官方文档／作者资料 | [MathWorks / Python with MATLAB](https://www.mathworks.com/products/matlab/matlab-and-python.html) |
| SAS | Python | 互通 / 同生态 | PROC PYTHON：SAS 支持在相应产品/版本中以 PROC PYTHON 集成 Python。 | 官方文档／作者资料 | [SAS / PROC PYTHON](https://documentation.sas.com/doc/en/pgmsascdc/9.4_3.5/proc/n1swmtygxeubqen1eo5lg64ovm0x.htm) |
| Stata | Python | 互通 / 同生态 | Python 集成：Stata 提供 Python 集成接口。 | 官方文档／作者资料 | [Stata / Python integration](https://www.stata.com/features/overview/python-integration/) |
| Wolfram Language | Python | 互通 / 同生态 | Python 客户端：Wolfram 提供官方 Python 客户端库。 | 官方文档／作者资料 | [Wolfram Client Library for Python](https://reference.wolfram.com/language/WolframClientForPython/) |
| q / kdb+ | SQL | 特征相似 | q-sql 查询风格：q-sql 提供表查询表达；不是标准 SQL 的兼容实现。 | 特征对照／整理 | [KX / q-sql](https://code.kx.com/q/basics/qsql/) |
| C | JavaScript | 特征相似 | C 风格控制语法：大括号、循环和运算符等语法相似；JS 具有不同的类型和对象语义。 | 特征对照／整理 | [Allen Wirfs-Brock & Brendan Eich / JavaScript: the First 20 Years](https://zenodo.org/records/4960086)、[Java Language Specification / Introduction](https://docs.oracle.com/javase/specs/jls/se25/html/jls-1.html) |
| Java | JavaScript | 特征相似 | 部分外观与命名：名字与部分外观相似，不表示 JavaScript 派生自 Java。 | 特征对照／整理 | [Allen Wirfs-Brock & Brendan Eich / JavaScript: the First 20 Years](https://zenodo.org/records/4960086) |
| Scheme | JavaScript | 设计借鉴 | 函数式设计：JavaScript 早期设计受 Scheme 的函数传统影响。 | 官方文档／作者资料 | [Allen Wirfs-Brock & Brendan Eich / JavaScript: the First 20 Years](https://zenodo.org/records/4960086) |
| Self | JavaScript | 设计借鉴 | 原型对象模型：JavaScript 的原型式对象模型具有 Self 的设计来源。 | 官方文档／作者资料 | [Allen Wirfs-Brock & Brendan Eich / JavaScript: the First 20 Years](https://zenodo.org/records/4960086) |
| JavaScript | TypeScript | 派生 / 扩展 | 静态类型扩展：TypeScript 官方定义为建立在 JavaScript 之上的类型化语言。 | 官方文档／作者资料 | [TypeScript / Official overview](https://www.typescriptlang.org/) |
| TypeScript | JavaScript | 编译输出 | 擦除类型后输出：TypeScript 通常输出 JavaScript；不是另一种 JS 运行时。 | 官方文档／作者资料 | [TypeScript / Official overview](https://www.typescriptlang.org/) |
| PHP | Hack | 派生 / 扩展 | 类型化演进：Hack 从 PHP 传统发展，运行在 HHVM；不代表当前两者完全兼容。 | 官方文档／作者资料 | [Hack / Introduction](https://docs.hhvm.com/hack/) |
| C | PHP | 设计借鉴 | 语法借鉴：PHP 官方 FAQ 明确列出 C、Java、Perl 的语法影响。 | 官方文档／作者资料 | [PHP / General Information](https://www.php.net/manual/en/faq.general.php) |
| Java | PHP | 设计借鉴 | 语法借鉴：PHP 官方 FAQ 明确列出 C、Java、Perl 的语法影响。 | 官方文档／作者资料 | [PHP / General Information](https://www.php.net/manual/en/faq.general.php) |
| Perl | PHP | 设计借鉴 | 语法借鉴：PHP 官方 FAQ 明确列出 C、Java、Perl 的语法影响。 | 官方文档／作者资料 | [PHP / General Information](https://www.php.net/manual/en/faq.general.php) |
| Perl | Ruby | 设计借鉴 | 多范式设计：Ruby 官方介绍列出的设计灵感之一。 | 官方文档／作者资料 | [Ruby / About](https://www.ruby-lang.org/en/about/) |
| Smalltalk | Ruby | 设计借鉴 | 多范式设计：Ruby 官方介绍列出的设计灵感之一。 | 官方文档／作者资料 | [Ruby / About](https://www.ruby-lang.org/en/about/) |
| Ada | Ruby | 设计借鉴 | 多范式设计：Ruby 官方介绍列出的设计灵感之一。 | 官方文档／作者资料 | [Ruby / About](https://www.ruby-lang.org/en/about/) |
| Lisp 家族 | Ruby | 设计借鉴 | 多范式设计：Ruby 官方介绍列出的设计灵感之一。 | 官方文档／作者资料 | [Ruby / About](https://www.ruby-lang.org/en/about/) |
| Perl | Raku | 派生 / 扩展 | Perl 6 的历史：Raku 来自 Perl 6 项目，后来以独立名称发展，不是 Perl 5 的兼容升级。 | 官方文档／作者资料 | [Raku / FAQ](https://docs.raku.org/language/faq) |
| Ruby | Crystal | 设计借鉴 | Ruby 风格语法：Crystal 官方明确说明其语法受 Ruby 启发。 | 官方文档／作者资料 | [Crystal / Official overview](https://crystal-lang.org/) |
| Crystal | Go / Golang | 特征相似 | channel 并发：两者都有基于 channel 的并发接口，底层和语义并不完全相同。 | 特征对照／整理 | [Crystal / Official overview](https://crystal-lang.org/)、[Go FAQ / Origins](https://go.dev/doc/faq#ancestors) |
| Lua | Luau | 派生 / 扩展 | 渐进类型扩展：Luau 基于 Lua 5.1 演进；不完全包含后续 Lua 的所有特征。 | 官方文档／作者资料 | [Luau / Official overview](https://luau.org/) |
| Lua | C | 互通 / 同生态 | 嵌入式 C API：Lua 提供嵌入宿主程序的 C API。 | 官方文档／作者资料 | [Lua / Reference Manual](https://www.lua.org/manual/5.4/) |
| Squirrel | C++ | 特征相似 | C/C++ 风格语法：Squirrel 的类和语法具有 C/C++ 风格；不是 C++ 方言。 | 官方文档／作者资料 | [Squirrel / Official overview](https://squirrel-lang.org/) |
| Squirrel | Lua | 特征相似 | 游戏嵌入脚本：二者均强调轻量级应用内嵌，语法和运行时并不相同。 | 特征对照／整理 | [Squirrel / Official overview](https://squirrel-lang.org/)、[Lua / Reference Manual](https://www.lua.org/manual/5.4/) |
| JavaScript | ActionScript | 特征相似 | ECMAScript 亲缘：二者有 ECMAScript 规范背景；ActionScript 3 与现代 JS 并非完全相同。 | 特征对照／整理 | [AIR / ActionScript overview](https://airsdk.dev/docs/development/introduction-to-air/introduction-to-actionscript-3.0) |
| CoffeeScript | JavaScript | 编译输出 | 编译为 JS：CoffeeScript 编译为 JavaScript。 | 官方文档／作者资料 | [CoffeeScript / Official overview](https://coffeescript.org/) |
| Elm | JavaScript | 编译输出 | 编译为 JS：Elm 编译生成 JavaScript，用于 Web 应用。 | 官方文档／作者资料 | [Elm / Official Guide](https://guide.elm-lang.org/) |
| Haskell | Elm | 特征相似 | 纯函数式与 ADT：纯函数式、代数数据类型等特征相似；Elm 的类型系统与生态有不同取舍。 | 特征对照／整理 | [Elm / Official Guide](https://guide.elm-lang.org/)、[Haskell / Official overview](https://www.haskell.org/) |
| Haskell | PureScript | 特征相似 | 类型类与函数式：PureScript 的外观与抽象风格类似 Haskell，但运行策略及类型细节不同。 | 特征对照／整理 | [PureScript / Official overview](https://www.purescript.org/)、[Haskell / Official overview](https://www.haskell.org/) |
| PureScript | JavaScript | 编译输出 | JS 编译目标：PureScript 常用编译目标为 JavaScript。 | 官方文档／作者资料 | [PureScript / Official overview](https://www.purescript.org/) |
| OCaml | Reason | 派生 / 扩展 | 另一种语法：Reason 为 OCaml 提供不同的表面语法及工具链。 | 官方文档／作者资料 | [Reason / What is Reason?](https://reasonml.github.io/docs/en/what-and-why) |
| OCaml | ReScript | 设计借鉴 | ML 编译器传统：ReScript 源于 OCaml/BuckleScript 的历史与类型系统传统，已独立演进。 | 官方文档／作者资料 | [ReScript / BuckleScript and Reason rebranding](https://rescript-lang.org/blog/bucklescript-is-rebranding/) |
| ReScript | JavaScript | 编译输出 | 编译为 JS：ReScript 面向 JavaScript 代码与生态。 | 官方文档／作者资料 | [ReScript / BuckleScript and Reason rebranding](https://rescript-lang.org/blog/bucklescript-is-rebranding/) |
| ReScript | TypeScript | 互通 / 同生态 | 类型定义桥接：两者可通过 JS 边界及类型桥接工具协作；非源码互相兼容。 | 特征对照／整理 | [ReScript / BuckleScript and Reason rebranding](https://rescript-lang.org/blog/bucklescript-is-rebranding/)、[TypeScript / Official overview](https://www.typescriptlang.org/) |
| Haxe | JavaScript | 编译输出 | 多目标编译：Haxe 官方列出的编译目标之一；目标语言不是其祖先。 | 官方文档／作者资料 | [Haxe / Compiler Targets](https://haxe.org/documentation/introduction/compiler-targets.html) |
| Haxe | C++ | 编译输出 | 多目标编译：Haxe 官方列出的编译目标之一；目标语言不是其祖先。 | 官方文档／作者资料 | [Haxe / Compiler Targets](https://haxe.org/documentation/introduction/compiler-targets.html) |
| Haxe | Java | 编译输出 | 多目标编译：Haxe 官方列出的编译目标之一；目标语言不是其祖先。 | 官方文档／作者资料 | [Haxe / Compiler Targets](https://haxe.org/documentation/introduction/compiler-targets.html) |
| Haxe | C# | 编译输出 | 多目标编译：Haxe 官方列出的编译目标之一；目标语言不是其祖先。 | 官方文档／作者资料 | [Haxe / Compiler Targets](https://haxe.org/documentation/introduction/compiler-targets.html) |
| Haxe | Python | 编译输出 | 多目标编译：Haxe 官方列出的编译目标之一；目标语言不是其祖先。 | 官方文档／作者资料 | [Haxe / Compiler Targets](https://haxe.org/documentation/introduction/compiler-targets.html) |
| Haxe | Lua | 编译输出 | 多目标编译：Haxe 官方列出的编译目标之一；目标语言不是其祖先。 | 官方文档／作者资料 | [Haxe / Compiler Targets](https://haxe.org/documentation/introduction/compiler-targets.html) |
| Dart | JavaScript | 编译输出 | Web 编译目标：Dart 可编译为 JavaScript；也有原生和 Wasm 目标。 | 官方文档／作者资料 | [Dart / Overview](https://dart.dev/overview) |
| Kotlin | JavaScript | 编译输出 | Kotlin/JS：Kotlin 支持 JavaScript 编译目标，独立于 Kotlin/JVM。 | 官方文档／作者资料 | [Kotlin FAQ](https://kotlinlang.org/docs/faq.html) |
| Scala | JavaScript | 编译输出 | Scala.js：Scala.js 使 Scala 面向 JavaScript 平台。 | 官方文档／作者资料 | [Scala / Official overview](https://www.scala-lang.org/) |
| Lisp 家族 | Common Lisp | 派生 / 扩展 | Lisp 方言：Common Lisp 属于 Lisp 家族。 | 官方文档／作者资料 | [Common Lisp HyperSpec / Introduction](https://www.lispworks.com/documentation/HyperSpec/Body/01_ab.htm) |
| Lisp 家族 | Scheme | 派生 / 扩展 | Lisp 方言：Scheme 属于 Lisp 家族。 | 官方文档／作者资料 | [R7RS Scheme report](https://small.r7rs.org/attachment/r7rs.pdf) |
| Scheme | Racket | 派生 / 扩展 | Scheme 传统：Racket 从 Scheme 传统发展为语言构建平台。 | 官方文档／作者资料 | [Racket / The Racket Guide](https://docs.racket-lang.org/guide/) |
| Lisp 家族 | Clojure | 派生 / 扩展 | JVM 上的 Lisp：Clojure 官方明确将其定位为 Lisp。 | 官方文档／作者资料 | [Clojure / Rationale](https://clojure.org/about/rationale) |
| Lisp 家族 | AutoLISP | 派生 / 扩展 | CAD 的 Lisp 方言：AutoLISP 是 AutoCAD 自动化的 Lisp 方言。 | 官方文档／作者资料 | [Autodesk / About AutoLISP](https://help.autodesk.com/view/OARX/2025/ENU/?guid=GUID-BAF6E2AF-5AD7-4F57-BBC3-3828E4C07736) |
| ML 家族 | Standard ML | 派生 / 扩展 | ML 家族：Standard ML 是 ML 家族的重要标准化语言。 | 官方文档／作者资料 | [Standard ML / Official resources](https://smlfamily.github.io/) |
| ML 家族 | OCaml | 派生 / 扩展 | ML / Caml 传统：OCaml 属于 ML/Caml 传统。 | 官方文档／作者资料 | [OCaml / History](https://ocaml.org/about) |
| ML 家族 | F# | 派生 / 扩展 | ML 家族：F# 属于 ML 家族，并运行于 .NET。 | 官方文档／作者资料 | [Microsoft / F# Tools and Resources](https://learn.microsoft.com/en-us/archive/msdn-magazine/2011/april/msdn-magazine-toolbox-fsharp-tools-and-resources) |
| OCaml | F# | 设计借鉴 | 语法与核心设计：F# 从 OCaml/ML 传统吸取大量语法和核心设计。 | 官方文档／作者资料 | [Microsoft / F# Tools and Resources](https://learn.microsoft.com/en-us/archive/msdn-magazine/2011/april/msdn-magazine-toolbox-fsharp-tools-and-resources) |
| OCaml | Haskell | 特征相似 | ADT 与类型推断：都支持 ADT、模式匹配和静态类型推断；求值及效应模型不同。 | 特征对照／整理 | [OCaml / History](https://ocaml.org/about)、[Haskell / Official overview](https://www.haskell.org/) |
| Prolog | Erlang | 特征相似 | 早期语法传统：Erlang 的早期实现及表面语法与 Prolog 有历史联系。 | 官方文档／作者资料 | [Erlang / FAQ](https://www.erlang.org/faq/introduction.html) |
| Erlang | Elixir | 互通 / 同生态 | BEAM / OTP：Elixir 运行于 Erlang 虚拟机，与 Erlang/OTP 库互通。 | 官方文档／作者资料 | [Elixir / Official overview](https://elixir-lang.org/) |
| Ruby | Elixir | 特征相似 | do/end 外观：部分语法外观容易联想到 Ruby，但 Elixir 的运行时和语义属另一体系。 | 特征对照／整理 | [Ruby / About](https://www.ruby-lang.org/en/about/)、[Elixir / Official overview](https://elixir-lang.org/) |
| Erlang | Gleam | 互通 / 同生态 | BEAM 互通：Gleam 可在 BEAM 运行并调用 Erlang 包。 | 官方文档／作者资料 | [Gleam / Official overview](https://gleam.run/) |
| Elixir | Gleam | 互通 / 同生态 | BEAM 包互通：Gleam 官方明确说明可使用 Elixir 包。 | 官方文档／作者资料 | [Gleam / Official overview](https://gleam.run/) |
| Gleam | JavaScript | 编译输出 | JS 编译目标：Gleam 另有 JavaScript 编译目标。 | 官方文档／作者资料 | [Gleam / Official overview](https://gleam.run/) |
| Rust | Gleam | 特征相似 | fn / let 外观：fn、let、代数数据类型等外观相似，不表示相同内存模型。 | 特征对照／整理 | [Gleam / Official overview](https://gleam.run/)、[Rust Reference / Influences](https://doc.rust-lang.org/reference/influences.html) |
| Prolog | Python | 互通 / 同生态 | Janus 接口：SWI-Prolog 的 Janus 接口支持 Prolog 与 Python 协作。 | 官方文档／作者资料 | [SWI-Prolog / Janus Python interface](https://www.swi-prolog.org/pldoc/man?section=janus) |
| SQL | PL/SQL | 派生 / 扩展 | Oracle 过程扩展：以 SQL 数据操作为基础，增加各自的过程式语法或方言特征；三者不完全兼容。 | 官方文档／作者资料 | [Oracle / Overview of PL/SQL](https://docs.oracle.com/en/database/oracle/oracle-database/19/lnpls/overview.html) |
| SQL | T-SQL | 派生 / 扩展 | SQL Server 方言：以 SQL 数据操作为基础，增加各自的过程式语法或方言特征；三者不完全兼容。 | 官方文档／作者资料 | [Microsoft / Transact-SQL Reference](https://learn.microsoft.com/en-us/sql/t-sql/language-reference) |
| SQL | PL/pgSQL | 派生 / 扩展 | PostgreSQL 过程语言：以 SQL 数据操作为基础，增加各自的过程式语法或方言特征；三者不完全兼容。 | 官方文档／作者资料 | [PostgreSQL / PL/pgSQL overview](https://www.postgresql.org/docs/current/plpgsql-overview.html) |
| SQL | SOQL | 特征相似 | SQL 风格子集：SOQL 的查询风格类似 SQL，但针对 Salesforce 对象，支持范围不同。 | 官方文档／作者资料 | [Salesforce / SOQL](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql.htm) |
| Apex | SOQL | 互通 / 同生态 | 内嵌查询：Apex 可直接使用 SOQL 查询 Salesforce 对象。 | 官方文档／作者资料 | [Salesforce / Introduction to Apex for Java Developers](https://developer.salesforce.com/blogs/2022/09/an-introduction-to-apex-for-java-developers)、[Salesforce / SOQL](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql.htm) |
| SQL | ABAP | 互通 / 同生态 | ABAP SQL：ABAP 提供内建 SQL 数据访问语句；ABAP 本身不是 SQL 的派生语言。 | 官方文档／作者资料 | [SAP / ABAP SQL glossary](https://help.sap.com/docs/abap-cloud/abap-keywords/abap-sql-glossary) |
| SQL | COBOL | 互通 / 同生态 | 嵌入式 SQL：COBOL 可通过嵌入式 SQL 等方案访问关系数据库。 | 官方文档／作者资料 | [IBM / COBOL and SQL](https://www.ibm.com/docs/en/db2-for-zos/13.0.0?topic=languages-cobol) |
| SQL | PL/I | 互通 / 同生态 | 嵌入式 SQL：PL/I 可通过相应数据库预编译器使用嵌入式 SQL。 | 官方文档／作者资料 | [IBM / PL/I SQL programming](https://www.ibm.com/docs/en/db2-for-zos/13.0.0?topic=languages-pli) |
| SQL | KQL / Kusto | 特征相似 | 查询对应写法：Microsoft 提供 SQL 与 Kusto 查询写法对照；KQL 不是 SQL 方言。 | 官方文档／作者资料 | [Microsoft / SQL to Kusto cheat sheet](https://learn.microsoft.com/en-us/kusto/query/sql-cheat-sheet) |
| SQL | Cypher | 特征相似 | 声明式查询：都能声明式查询数据；SQL 主要针对关系数据，Cypher 针对属性图。 | 特征对照／整理 | [Neo4j / Cypher introduction](https://neo4j.com/docs/cypher-manual/current/introduction/) |
| SQL | GraphQL | 特征相似 | 查询用途对照：都使用声明式查询，但 GraphQL 面向 API 数据图，不是 SQL 方言。 | 特征对照／整理 | [GraphQL / GraphQL.js](https://www.graphql-js.org/docs/) |
| JavaScript | GraphQL | 互通 / 同生态 | JS 参考实现：GraphQL.js 是 JavaScript 的 GraphQL 实现；不是说 GraphQL 只能配 JS。 | 官方文档／作者资料 | [GraphQL / GraphQL.js](https://www.graphql-js.org/docs/) |
| Power Query M | DAX | 互通 / 同生态 | Power BI 分工：M 处理数据获取与转换，DAX 处理模型计算；只是同产品生态。 | 官方文档／作者资料 | [Microsoft / Power Query M specification](https://learn.microsoft.com/en-us/powerquery-m/power-query-m-language-specification)、[Microsoft / DAX overview](https://learn.microsoft.com/en-us/dax/dax-overview) |
| DAX | SQL | 特征相似 | 分析与聚合：数据分析和聚合任务可对照，表达式与查询语义不同。 | 特征对照／整理 | [Microsoft / DAX overview](https://learn.microsoft.com/en-us/dax/dax-overview)、[Microsoft / Transact-SQL Reference](https://learn.microsoft.com/en-us/sql/t-sql/language-reference) |
| Bourne shell / sh | Bash | 派生 / 扩展 | Bourne 兼容扩展：Bash 继承并扩展 Bourne shell 传统，不等于只包含 POSIX sh。 | 官方文档／作者资料 | [GNU Bash / What is Bash?](https://www.gnu.org/software/bash/manual/html_node/What-is-Bash_003f.html) |
| Bourne shell / sh | Zsh | 设计借鉴 | Bourne shell 传统：Zsh 属于 Unix shell 传统；不能假定所有 sh 脚本无条件兼容。 | 官方文档／作者资料 | [Zsh / Introduction](https://zsh.sourceforge.io/Intro/intro_1.html) |
| Bash | Zsh | 特征相似 | 命令与展开：交互式命令和许多展开语法相似，数组、选项等细节不同。 | 特征对照／整理 | [GNU Bash / What is Bash?](https://www.gnu.org/software/bash/manual/html_node/What-is-Bash_003f.html)、[Zsh / Introduction](https://zsh.sourceforge.io/Intro/intro_1.html) |
| Bourne shell / sh | PowerShell | 特征相似 | 管道外观：都使用管道；传统 shell 主要传字节/文本，PowerShell 传 .NET 对象。 | 特征对照／整理 | [Microsoft / PowerShell overview](https://learn.microsoft.com/en-us/powershell/scripting/overview) |
| AWK | Perl | 特征相似 | 文本与记录处理：文本处理、模式匹配及单行程序用途相近；语言机制不同。 | 特征对照／整理 | [GNU AWK / History](https://www.gnu.org/software/gawk/manual/html_node/History.html)、[Perl / perl](https://perldoc.perl.org/perl) |
| Tcl | C | 互通 / 同生态 | 嵌入式 C API：Tcl 可嵌入 C 应用并通过 C API 扩展。 | 官方文档／作者资料 | [Tcl / C API](https://www.tcl-lang.org/man/tcl8.6/TclLib/contents.htm) |
| RPG | COBOL | 互通 / 同生态 | IBM i / ILE：IBM i 中可用混合语言程序协作；不是共同语法或派生关系。 | 官方文档／作者资料 | [IBM / Mixed-language applications](https://www.ibm.com/docs/en/i/7.5.0?topic=concepts-mixed-language-programming) |
| C | RPG | 互通 / 同生态 | IBM i / ILE：相应 ILE 工具链支持跨语言程序组合。 | 官方文档／作者资料 | [IBM / Mixed-language applications](https://www.ibm.com/docs/en/i/7.5.0?topic=concepts-mixed-language-programming) |
| C++ | CUDA C++ | 派生 / 扩展 | CUDA 扩展：CUDA C++ 在 C++ 上增加 GPU 执行和内存等机制。 | 官方文档／作者资料 | [NVIDIA / CUDA C++ Programming Guidelines](https://docs.nvidia.com/cuda/cuda-for-tegra-appnote/cudaguideV3.0.1.pdf) |
| C | OpenCL C | 派生 / 扩展 | C99 基础扩展：OpenCL C 基于 C99 并增加设备内核相关约束和能力。 | 官方文档／作者资料 | [Khronos / OpenCL C Specification](https://registry.khronos.org/OpenCL/specs/3.0-unified/html/OpenCL_C.html) |
| Verilog | SystemVerilog | 派生 / 扩展 | 设计与验证扩展：SystemVerilog 对 Verilog 加入类型、接口、断言和验证机制等。 | 官方文档／作者资料 | [AMD / SystemVerilog support](https://docs.amd.com/r/en-US/ug901-vivado-synthesis/SystemVerilog-Support) |
| VHDL | Verilog | 互通 / 同生态 | 混合 HDL 仿真：支持相应功能的 EDA 工具可以做混合语言设计与仿真。 | 官方文档／作者资料 | [AMD / Mixed-Language Simulation](https://docs.amd.com/r/en-US/ug900-vivado-logic-simulation/Mixed-Language-Simulation) |
| VHDL | Ada | 特征相似 | 强类型与声明外观：类型声明、块结构等外观可类比；不以此断言完整历史继承。 | 特征对照／整理 | [AMD / Mixed-Language Simulation](https://docs.amd.com/r/en-US/ug900-vivado-logic-simulation/Mixed-Language-Simulation) |
| C | Verilog | 特征相似 | 部分运算与控制外观：仅比较部分运算符与控制结构外观；Verilog 描述并行硬件。 | 特征对照／整理 | [AMD / Mixed-Language Simulation](https://docs.amd.com/r/en-US/ug900-vivado-logic-simulation/Mixed-Language-Simulation)、[Java Language Specification / Introduction](https://docs.oracle.com/javase/specs/jls/se25/html/jls-1.html) |
| Pascal | Structured Text / ST | 特征相似 | 结构化文本外观：PLC ST 的 IF、类型与语句块结构可与 Pascal 风格对照。 | 官方文档／作者资料 | [Beckhoff / Structured Text](https://infosys.beckhoff.com/content/1033/tc3_plc_intro/2526757515.html) |
| Structured Text / ST | Ladder Diagram / LD | 互通 / 同生态 | 同一 PLC 工程：IEC 61131-3 工程可结合不同实现语言的程序组织单元，具体以工具支持为准。 | 官方文档／作者资料 | [CODESYS / Implementation Languages](https://content.helpme-codesys.com/en/CODESYS%20Development%20System/_cds_struct_reference_programming_languages.html) |
| Structured Text / ST | Function Block Diagram | 互通 / 同生态 | 同一 PLC 工程：IEC 61131-3 工程可结合不同实现语言的程序组织单元，具体以工具支持为准。 | 官方文档／作者资料 | [CODESYS / Implementation Languages](https://content.helpme-codesys.com/en/CODESYS%20Development%20System/_cds_struct_reference_programming_languages.html) |
| Ladder Diagram / LD | Function Block Diagram | 互通 / 同生态 | 同一 PLC 工程：IEC 61131-3 工程可结合不同实现语言的程序组织单元，具体以工具支持为准。 | 官方文档／作者资料 | [CODESYS / Implementation Languages](https://content.helpme-codesys.com/en/CODESYS%20Development%20System/_cds_struct_reference_programming_languages.html) |
| LabVIEW G | C | 互通 / 同生态 | 共享库调用：LabVIEW 可通过调用库函数等机制使用 C/C++ 动态库。 | 官方文档／作者资料 | [NI / Calling C/C++ DLLs from LabVIEW](https://www.ni.com/en/support/documentation/supplemental/06/calling-c-c---dlls-from-labview.html) |
| C++ | Solidity | 设计借鉴 | 官方列出的影响：Solidity 官方明确列出 C++、Python 与 JavaScript 的设计影响。 | 官方文档／作者资料 | [Solidity / Introduction](https://docs.soliditylang.org/en/latest/) |
| Python | Solidity | 设计借鉴 | 官方列出的影响：Solidity 官方明确列出 C++、Python 与 JavaScript 的设计影响。 | 官方文档／作者资料 | [Solidity / Introduction](https://docs.soliditylang.org/en/latest/) |
| JavaScript | Solidity | 设计借鉴 | 官方列出的影响：Solidity 官方明确列出 C++、Python 与 JavaScript 的设计影响。 | 官方文档／作者资料 | [Solidity / Introduction](https://docs.soliditylang.org/en/latest/) |
| Python | Vyper | 特征相似 | Python 风格语法：Vyper 官方定位为 Pythonic 合约语言；不是 Python 的执行环境。 | 官方文档／作者资料 | [Vyper / Introduction](https://docs.vyperlang.org/en/stable/) |
| Solidity | Vyper | 互通 / 同生态 | 同为 EVM 合约：二者都可用于 EVM 合约，语法、特征及生成字节码不同。 | 官方文档／作者资料 | [Solidity / Introduction](https://docs.soliditylang.org/en/latest/)、[Vyper / Introduction](https://docs.vyperlang.org/en/stable/) |
| Move | Rust | 特征相似 | 资源与线性约束：两者均强调受约束的资源使用；只作设计特征对照，所有权机制不等价。 | 特征对照／整理 | [Move / The Move Book](https://move-language.github.io/move/introduction.html)、[Rust Reference / Influences](https://doc.rust-lang.org/reference/influences.html) |
| Move | Solidity | 特征相似 | 合约用途对照：都用于链上合约，但虚拟机、资源及状态模型不同，不是源码互通。 | 特征对照／整理 | [Move / The Move Book](https://move-language.github.io/move/introduction.html)、[Solidity / Introduction](https://docs.soliditylang.org/en/latest/) |
