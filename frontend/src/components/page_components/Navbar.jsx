import { Avatar, HStack, defineStyle } from "@chakra-ui/react"

const ringCss = defineStyle({
    outlineWidth: "2px",
    outlineColor: "colorPalette.500",
    outlineOffset: "2px",
    outlineStyle: "solid",
  })

export default function Navbar({ name = "User", profileUrl }) {
    return (
      <nav className="flex h-16 items-center justify-between bg-white border-b-2 border-violet-200 shadow-md px-6 text-gray-800">
        {/* Left */}
        <div className="flex items-center gap-2 relative left-10">
          <img
            src="/gradient-abstract-logo.png"
            alt="Company Logo"
            className="h-11 w-11"
          />
          <span className="text-2xl font-bold">
            Technovators
          </span>
        </div>
  
        {/* Center */}
        <div className="absolute left-1/2 -translate-x-1/2">
          <span className="text-6xl font-extrabold tracking-wide">
            Online Assessment
          </span>
        </div>

        {/* Right */}
            <div className="flex items-center gap-3 relative right-10">
                <span className="text-2xl">
                    Hi, {name}
                </span>
                <HStack gap="4">
                    <Avatar.Root css={ringCss} colorPalette="purple">
                        <Avatar.Fallback name="Random" />
                    </Avatar.Root>
                </HStack>
            </div>
      </nav>
    );
  }
  