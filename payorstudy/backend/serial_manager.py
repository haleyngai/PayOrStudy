"""
Serial Manager - Mock hardware communication handler
Handles commands that would normally be sent to Arduino hardware
"""

import json

class SerialManager:
    def __init__(self):
        """Initialize the serial manager in mock mode"""
        self.mock_mode = True
        print("SerialManager initialized in MOCK mode")
    
    def send_command(self, cmd, args=None):
        """
        Send a command to hardware (currently mocked)
        
        Args:
            cmd (str): Command to send
            args (dict): Optional arguments for the command
            
        Returns:
            str: Mock response from hardware
        """
        if self.mock_mode:
            return self._mock_command(cmd, args or {})
        else:
            # Future: Implement actual serial communication
            pass
    
    def _mock_command(self, cmd, args):
        """Mock hardware command responses"""
        command_handlers = {
            'led': self._mock_led_command,
            'display': self._mock_display_command,
            'buzzer': self._mock_buzzer_command,
            'motor': self._mock_motor_command,
            'status': self._mock_status_command
        }
        
        handler = command_handlers.get(cmd.lower())
        if handler:
            return handler(args)
        else:
            return f"MOCK: Unknown command '{cmd}' with args {args}"
    
    def _mock_led_command(self, args):
        """Mock LED control commands"""
        color = args.get('color', 'red')
        action = args.get('action', 'on')
        duration = args.get('duration', 1000)
        
        print(f"🔴 MOCK LED: {action} {color} LED for {duration}ms")
        return f"LED {action} {color} for {duration}ms"
    
    def _mock_display_command(self, args):
        """Mock display commands"""
        text = args.get('text', 'Hello')
        line = args.get('line', 1)
        
        print(f"📺 MOCK DISPLAY: Line {line}: '{text}'")
        return f"Display '{text}' on line {line}"
    
    def _mock_buzzer_command(self, args):
        """Mock buzzer commands"""
        frequency = args.get('frequency', 1000)
        duration = args.get('duration', 500)
        pattern = args.get('pattern', 'single')
        
        print(f"🔊 MOCK BUZZER: {pattern} beep at {frequency}Hz for {duration}ms")
        return f"Buzzer {pattern} at {frequency}Hz for {duration}ms"
    
    def _mock_motor_command(self, args):
        """Mock motor commands"""
        motor = args.get('motor', 1)
        direction = args.get('direction', 'forward')
        speed = args.get('speed', 50)
        
        print(f"⚙️ MOCK MOTOR: Motor {motor} {direction} at speed {speed}")
        return f"Motor {motor} {direction} at speed {speed}"
    
    def _mock_status_command(self, args):
        """Mock status query commands"""
        print("📊 MOCK STATUS: Querying hardware status")
        return {
            'status': 'online',
            'temperature': '23.5°C',
            'voltage': '5.1V',
            'motors': ['idle', 'idle'],
            'leds': ['off', 'off', 'off', 'off']
        }
    
    def enable_real_mode(self, port=None, baudrate=9600):
        """Enable real serial communication (not implemented)"""
        print("⚠️ Real serial mode not implemented yet")
        self.mock_mode = True
    
    def disable_real_mode(self):
        """Disable real serial communication"""
        self.mock_mode = True
        print("SerialManager switched to MOCK mode")


